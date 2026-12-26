"""The shapes of data this API accepts, saves and returns.

Python code uses snake_case (selling_price) and JSON uses camelCase
(sellingPrice). ApiModel converts between them; requests may use either.
"""

from datetime import datetime
from typing import Annotated, Literal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    HttpUrl,
    TypeAdapter,
    field_validator,
)
from pydantic.alias_generators import to_camel


class ApiModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        str_strip_whitespace=True,
        allow_inf_nan=False,
    )


# ---------- Request ----------

_http_url = TypeAdapter(HttpUrl)
MAX_AMOUNT = 1_000_000_000_000


def clean_url(value: str) -> str:
    """Accept "example.com" as well as a full address, and return a full one."""
    value = value.strip()
    if "://" not in value:
        value = f"https://{value}"
    message = "Enter a web address, such as example.com."
    try:
        url = _http_url.validate_python(value)
    except ValueError:
        raise ValueError(message) from None
    if "." not in (url.host or "").strip("."):
        raise ValueError(message)
    return str(url)


class AnalyzeRequest(ApiModel):
    product_name: str = Field(min_length=1, max_length=120)
    description: str = Field(min_length=20, max_length=5000)
    target_country: str = Field(min_length=1, max_length=80)
    target_audience: str = Field(min_length=1, max_length=300)
    selling_price: float = Field(gt=0, le=MAX_AMOUNT)
    product_cost: float = Field(ge=0, le=MAX_AMOUNT)
    initial_budget: float = Field(gt=0, le=MAX_AMOUNT)
    currency: str = Field(pattern=r"^[A-Z]{3}$", description="Such as USD")
    business_model: Literal["D2C", "B2C", "B2B"]
    budget_flexibility: Literal["strict", "flexible"]
    website_url: str | None = None
    competitor_urls: list[str] = Field(default_factory=list, max_length=5)

    @field_validator("website_url")
    @classmethod
    def check_website(cls, value: str | None) -> str | None:
        return clean_url(value) if value else None

    @field_validator("competitor_urls")
    @classmethod
    def check_competitors(cls, values: list[str]) -> list[str]:
        return [clean_url(value) for value in values if value]


# ---------- Report ----------

Verdict = Literal["Go", "Go with conditions", "No-go", "Not assessed"]
Rating = Literal["Strong", "Moderate", "Watch", "Not assessed"]
Level = Literal["Low", "Medium", "High"]


class UnitEconomics(ApiModel):
    """How one unit's selling price is used up."""

    price: float
    product_cost: float
    shipping_and_fees: float
    marketing: float

    def profit(self) -> float:
        return self.price - self.product_cost - self.shipping_and_fees - self.marketing


class MonthValue(ApiModel):
    month: str
    value: float


class Finding(ApiModel):
    term: str
    detail: str


class MarketSection(ApiModel):
    rating: Rating
    summary: str
    search_interest: list[MonthValue]
    findings: list[Finding]


class Competitor(ApiModel):
    name: str
    price: float
    rating: Annotated[float, Field(ge=0, le=5)]
    strength: str
    gap: str


class CompetitorSection(ApiModel):
    rating: Rating
    summary: str
    rows: list[Competitor]


class ProductSection(ApiModel):
    rating: Rating
    summary: str
    strengths: list[str]
    weaknesses: list[str]


class CostItem(ApiModel):
    item: str
    amount: float


class FinancialSection(ApiModel):
    rating: Rating
    unit: UnitEconomics
    monthly_fixed_costs: float
    setup_costs: list[CostItem]
    cumulative_profit: list[MonthValue]
    # None when a sale earns nothing, or launch costs aren't repaid in 12 months.
    break_even_units: int | None
    payback_month: int | None


class Channel(ApiModel):
    name: str
    amount: float


class Phase(ApiModel):
    when: str
    title: str
    detail: str


class MarketingSection(ApiModel):
    rating: Rating
    summary: str
    channels: list[Channel]
    phases: list[Phase]


class Risk(ApiModel):
    risk: str
    likelihood: Level
    impact: Level
    response: str


class RiskSection(ApiModel):
    rating: Rating
    summary: str
    rows: list[Risk]


class Recommendation(ApiModel):
    verdict: Verdict
    summary: str
    conditions: list[str]


class Report(ApiModel):
    market: MarketSection
    competitors: CompetitorSection
    product: ProductSection
    financials: FinancialSection
    marketing: MarketingSection
    risks: RiskSection
    recommendation: Recommendation


# ---------- Responses ----------


class Analysis(ApiModel):
    """One saved analysis. This is exactly what each JSON file contains."""

    id: str
    created_at: datetime
    is_placeholder: bool
    brief: AnalyzeRequest
    report: Report


class AnalysisSummary(ApiModel):
    """The short version used in lists."""

    id: str
    created_at: datetime
    is_placeholder: bool
    product_name: str
    target_country: str
    business_model: str
    currency: str
    verdict: Verdict
    unit: UnitEconomics

    @classmethod
    def from_analysis(cls, analysis: Analysis) -> "AnalysisSummary":
        return cls(
            id=analysis.id,
            created_at=analysis.created_at,
            is_placeholder=analysis.is_placeholder,
            product_name=analysis.brief.product_name,
            target_country=analysis.brief.target_country,
            business_model=analysis.brief.business_model,
            currency=analysis.brief.currency,
            verdict=analysis.report.recommendation.verdict,
            unit=analysis.report.financials.unit,
        )


class Health(ApiModel):
    status: Literal["ok"] = "ok"


class FieldError(ApiModel):
    field: str
    message: str


class ErrorResponse(ApiModel):
    """Every error uses this shape. `errors` is filled for invalid fields."""

    detail: str
    errors: list[FieldError] = Field(default_factory=list)

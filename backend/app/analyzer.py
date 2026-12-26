"""Builds the report for a brief.

PLACEHOLDER: nothing here is researched. The price, cost and budget come from
the user. Every other number is a fixed assumption, and the text says so.
A later phase replaces build_report() with real analysis and keeps its output shape.
"""

import math

from .models import (
    AnalyzeRequest,
    Channel,
    Competitor,
    CompetitorSection,
    CostItem,
    FinancialSection,
    Finding,
    MarketingSection,
    MarketSection,
    MonthValue,
    Phase,
    ProductSection,
    Recommendation,
    Report,
    Risk,
    RiskSection,
    UnitEconomics,
)

# Shares of the selling price
SHIPPING_AND_FEES_SHARE = 0.15
MARKETING_SHARE = 0.20

# Shares of the initial budget. These add up to 1.
STOCK_SHARE = 0.50
LAUNCH_ADS_SHARE = 0.20
STORE_SETUP_SHARE = 0.15
TESTING_SHARE = 0.05
CONTINGENCY_SHARE = 0.10

# Running costs each month, as a share of the initial budget
MONTHLY_FIXED_SHARE = 0.03

MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
SEARCH_INTEREST = [55, 58, 62, 68, 74, 80, 78, 70, 66, 72, 88, 100]
SALES_GROWTH = [0.3, 0.45, 0.6, 0.75, 0.9, 1.0, 1.1, 1.2, 1.25, 1.3, 1.35, 1.4]


def build_report(brief: AnalyzeRequest) -> Report:
    return Report(
        market=_market(brief),
        competitors=_competitors(brief),
        product=_product(),
        financials=_financials(brief),
        marketing=_marketing(brief),
        risks=_risks(),
        recommendation=Recommendation(
            verdict="Not assessed",
            summary=(
                f"{brief.product_name} hasn't been assessed yet. A go or no-go "
                "will appear here once market research is available."
            ),
            conditions=[
                "Your supplier has confirmed the unit cost in writing",
                "You have checked the safety and import rules for "
                f"{brief.target_country}",
                "You have real quotes for shipping and payment fees",
            ],
        ),
    )


def _market(brief: AnalyzeRequest) -> MarketSection:
    return MarketSection(
        rating="Not assessed",
        summary=(
            f"Placeholder. This section will cover demand in {brief.target_country}. "
            "The curve below is an example, not real search data."
        ),
        search_interest=[
            MonthValue(month=month, value=value)
            for month, value in zip(MONTHS, SEARCH_INTEREST, strict=True)
        ],
        findings=[
            Finding(term="Who buys", detail=f"You said: {brief.target_audience}"),
            Finding(term="Why now", detail="Not researched yet."),
            Finding(term="What limits it", detail="Not researched yet."),
        ],
    )


def _competitors(brief: AnalyzeRequest) -> CompetitorSection:
    # Made-up sellers. They are never linked to the URLs the user entered.
    examples = [("A", 0.5, 3.8), ("B", 0.75, 4.1), ("C", 1.3, 4.3), ("D", 1.8, 4.6)]
    given = len(brief.competitor_urls)
    if given:
        note = f"Competitor links saved but not visited yet: {given}."
    else:
        note = "You didn't add any competitor links."
    return CompetitorSection(
        rating="Not assessed",
        summary=f"Placeholder. The sellers and prices below are made up. {note}",
        rows=[
            Competitor(
                name=f"Competitor {letter}",
                price=round(brief.selling_price * factor, 2),
                rating=rating,
                strength="Not researched yet",
                gap="Not researched yet",
            )
            for letter, factor, rating in examples
        ],
    )


def _product() -> ProductSection:
    return ProductSection(
        rating="Not assessed",
        summary="Placeholder. Your description will be compared with similar products here.",
        strengths=[],
        weaknesses=[],
    )


def _financials(brief: AnalyzeRequest) -> FinancialSection:
    price, budget = brief.selling_price, brief.initial_budget
    unit = UnitEconomics(
        price=price,
        product_cost=brief.product_cost,
        shipping_and_fees=round(price * SHIPPING_AND_FEES_SHARE, 2),
        marketing=round(price * MARKETING_SHARE, 2),
    )
    profit = round(unit.profit(), 2)
    fixed_costs = round(budget * MONTHLY_FIXED_SHARE, 2)

    # Example sales: revenue of about a fifth of the budget in a normal month.
    normal_month_units = max(1, round(budget * 0.2 / price))
    total = -budget * (STORE_SETUP_SHARE + TESTING_SHARE)
    cumulative: list[MonthValue] = []
    payback_month = None
    for number, growth in enumerate(SALES_GROWTH, start=1):
        total += round(normal_month_units * growth) * profit - fixed_costs
        cumulative.append(MonthValue(month=f"M{number}", value=round(total, 2)))
        if payback_month is None and total >= 0:
            payback_month = number

    return FinancialSection(
        rating="Not assessed",
        unit=unit,
        monthly_fixed_costs=fixed_costs,
        setup_costs=[
            CostItem(item="First stock order", amount=round(budget * STOCK_SHARE, 2)),
            CostItem(item="Launch advertising", amount=round(budget * LAUNCH_ADS_SHARE, 2)),
            CostItem(item="Store and brand setup", amount=round(budget * STORE_SETUP_SHARE, 2)),
            CostItem(item="Product testing", amount=round(budget * TESTING_SHARE, 2)),
            CostItem(item="Contingency", amount=round(budget * CONTINGENCY_SHARE, 2)),
        ],
        cumulative_profit=cumulative,
        break_even_units=math.ceil(fixed_costs / profit) if profit > 0 else None,
        payback_month=payback_month,
    )


def _marketing(brief: AnalyzeRequest) -> MarketingSection:
    ads_budget = brief.initial_budget * LAUNCH_ADS_SHARE
    channels = [("Paid social", 0.4), ("Creators", 0.3), ("Paid search", 0.2), ("Email", 0.1)]
    return MarketingSection(
        rating="Not assessed",
        summary=(
            "Placeholder. This is a generic split of the launch advertising budget, "
            "not a plan made for your product."
        ),
        channels=[
            Channel(name=name, amount=round(ads_budget * share, 2))
            for name, share in channels
        ],
        phases=[
            Phase(when="Days 1 to 30", title="Prove the message",
                  detail="Collect the first reviews from a small group of buyers."),
            Phase(when="Days 31 to 60", title="Find the best channel",
                  detail="Run small tests and stop the ones that lose money."),
            Phase(when="Days 61 to 90", title="Put money behind it",
                  detail="Move spending to the channel that sells best."),
        ],
    )


def _risks() -> RiskSection:
    return RiskSection(
        rating="Not assessed",
        summary="Placeholder. These are common launch risks, not ones found for your product.",
        rows=[
            Risk(risk="Unit cost rises after the first order", likelihood="Medium",
                 impact="High", response="Agree the price for repeat orders up front."),
            Risk(risk="Advertising costs more than planned", likelihood="High",
                 impact="Medium", response="Set a limit per sale and pause adverts that pass it."),
            Risk(risk="First stock order sells slowly", likelihood="Medium",
                 impact="High", response="Ask the supplier for a smaller first batch."),
        ],
    )

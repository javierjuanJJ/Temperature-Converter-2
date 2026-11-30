# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

General users who need a quick temperature conversion — cooking, travel, weather, or science — usually from a phone or laptop browser. They arrive already knowing the value and the two units in mind, and want an answer without an account, setup, or explanation.

## Product Purpose

A single-purpose temperature converter that turns one value between Celsius, Fahrenheit, and Kelvin. Success means the user gets a clear, correctly formatted answer in one pass and leaves.

## Positioning

Deliberately narrow: one temperature, three units, one conversion per interaction. It is not a multi-category unit converter or a data tool; its value is a focused, instant answer with no signup, history, or feature sprawl.

## Operating Context

Used in short, ad-hoc browser sessions — often on mobile — where the user already knows the value and the source and target units. The interaction is: enter a value, choose "from" and "to" units, submit, read the result.

## Capabilities and Constraints

- Converts between Celsius, Fahrenheit, and Kelvin; all three are selectable as both source and target.
- One conversion at a time; changing the value or either unit clears the previous result.
- Convert stays disabled until all three fields — value, from unit, to unit — are filled.
- Results are presented as a sentence: `<value> <From Unit> = <converted> <To Unit>` (for example, "34 Celsius is 93.2 Fahrenheit"), with the result shown in green.
- Integer results render without decimals; non-integers use one decimal place.
- Scope is fixed to temperature only; no other measurement categories, conversion history, or saved conversions.
- The wireframe (image.png) is binding for behavior; the visual design is free to change.

## Evidence on Hand

- image.png at the workspace root: wireframe showing the layout, the disabled-until-complete rule, and the green result line.

## Product Principles

1. One job, done instantly: resist adding categories, history, or settings.
2. The answer is the interface: the converted result should be the most legible thing on screen.
3. No dead ends: the form communicates exactly what is still missing before Convert unlocks.
4. Trust the math visibly: formatting and unit labels make it obvious what was converted into what.

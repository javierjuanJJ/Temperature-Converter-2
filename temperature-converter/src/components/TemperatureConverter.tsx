import { useState, type FormEvent } from "react"
import { Thermometer, ThermometerSnowflake, ThermometerSun } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Unit = "celsius" | "fahrenheit" | "kelvin"
type TempTone = "cold" | "mild" | "hot"

type ConversionResult = {
  input: string
  from: Unit
  to: Unit
  formatted: string
  tone: TempTone
}

const unitLabels: Record<Unit, string> = {
  celsius: "Celsius",
  fahrenheit: "Fahrenheit",
  kelvin: "Kelvin",
}

const toneIcons: Record<TempTone, typeof Thermometer> = {
  cold: ThermometerSnowflake,
  mild: Thermometer,
  hot: ThermometerSun,
}

function toCelsius(value: number, from: Unit): number {
  switch (from) {
    case "celsius":
      return value
    case "fahrenheit":
      return (value - 32) * (5 / 9)
    case "kelvin":
      return value - 273.15
  }
}

function convertTemperature(value: number, from: Unit, to: Unit): number {
  if (from === to) return value

  const celsius = toCelsius(value, from)

  switch (to) {
    case "celsius":
      return celsius
    case "fahrenheit":
      return celsius * (9 / 5) + 32
    case "kelvin":
      return celsius + 273.15
  }
}

function joinWithAnd(items: string[]): string {
  if (items.length === 0) return ""
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
}

function getValidationMessage(value: string, from: Unit | ""): string | null {
  if (value === "") return null

  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return "Enter a valid number."
  if (from === "kelvin" && parsed < 0) return "Kelvin cannot be below absolute zero (0 K)."

  return null
}

export function TemperatureConverter() {
  const [temperature, setTemperature] = useState("")
  const [fromUnit, setFromUnit] = useState<Unit | "">("")
  const [toUnit, setToUnit] = useState<Unit | "">("")
  const [result, setResult] = useState<ConversionResult | null>(null)

  const validationMessage = getValidationMessage(temperature, fromUnit)
  const isConvertEnabled =
    temperature !== "" && fromUnit !== "" && toUnit !== "" && !validationMessage

  const missingFields = [
    temperature === "" ? "a value" : null,
    fromUnit === "" ? "a source unit" : null,
    toUnit === "" ? "a target unit" : null,
  ].filter((field): field is string => field !== null)

  const statusMessage = missingFields.length
    ? `To convert, add ${joinWithAnd(missingFields)}.`
    : "Ready to convert — press Enter or Convert."

  const clearResult = () => setResult(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (temperature === "" || fromUnit === "" || toUnit === "" || validationMessage) return

    const value = Number(temperature)
    const celsius = toCelsius(value, fromUnit)
    const converted = convertTemperature(value, fromUnit, toUnit)
    const formatted = Number.isInteger(converted) ? converted.toString() : converted.toFixed(1)

    const tone: TempTone = celsius < 10 ? "cold" : celsius <= 25 ? "mild" : "hot"

    setResult({ input: temperature, from: fromUnit, to: toUnit, formatted, tone })
  }

  const ResultIcon = result ? toneIcons[result.tone] : null

  return (
    <Card className="w-full max-w-2xl mx-auto border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/30 shadow-md">
      <CardHeader>
        <CardTitle
          role="heading"
          aria-level={1}
          className="text-2xl font-normal text-primary sm:text-3xl"
        >
          Temperature Converter
        </CardTitle>
        <CardDescription className="text-lg">
          Enter the temperature, select units and submit
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-full sm:w-auto">
              <label htmlFor="temperature-value" className="sr-only">
                Temperature value
              </label>
              <Input
                id="temperature-value"
                type="number"
                step="any"
                placeholder="0.00"
                value={temperature}
                aria-invalid={Boolean(validationMessage)}
                aria-describedby="convert-hint"
                onChange={(e) => {
                  setTemperature(e.target.value)
                  clearResult()
                }}
                className="w-full text-center text-lg h-14 border-primary/30 bg-secondary/50 font-semibold shadow-inner transition-colors focus-visible:border-primary sm:w-32"
              />
            </div>

            <div className="w-full sm:w-auto">
              <label htmlFor="from-unit" className="sr-only">
                From unit
              </label>
              <Select
                value={fromUnit}
                onValueChange={(value) => {
                  setFromUnit(value as Unit)
                  clearResult()
                }}
              >
                <SelectTrigger
                  id="from-unit"
                  className="w-full h-14 text-lg border-primary/30 bg-secondary/50 font-medium shadow-sm transition-colors hover:bg-secondary sm:w-48"
                >
                  <SelectValue placeholder="From Unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fahrenheit">Fahrenheit</SelectItem>
                  <SelectItem value="celsius">Celsius</SelectItem>
                  <SelectItem value="kelvin">Kelvin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full sm:w-auto">
              <label htmlFor="to-unit" className="sr-only">
                To unit
              </label>
              <Select
                value={toUnit}
                onValueChange={(value) => {
                  setToUnit(value as Unit)
                  clearResult()
                }}
              >
                <SelectTrigger
                  id="to-unit"
                  className="w-full h-14 text-lg border-primary/30 bg-secondary/50 font-medium shadow-sm transition-colors hover:bg-secondary sm:w-48"
                >
                  <SelectValue placeholder="To Unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fahrenheit">Fahrenheit</SelectItem>
                  <SelectItem value="celsius">Celsius</SelectItem>
                  <SelectItem value="kelvin">Kelvin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              disabled={!isConvertEnabled}
              aria-describedby="convert-hint"
              className="w-full h-14 px-8 text-lg font-semibold shadow-md transition-all hover:shadow-lg hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              Convert
            </Button>
          </div>

          <div className="space-y-3">
            {validationMessage ? (
              <p
                id="convert-hint"
                role="alert"
                className="text-sm font-medium text-destructive dark:text-red-300"
              >
                {validationMessage}
              </p>
            ) : (
              <p id="convert-hint" role="status" className="text-sm text-muted-foreground">
                {statusMessage}
              </p>
            )}

            <div aria-live="polite" aria-atomic="true" role="status">
              {result && ResultIcon && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-5 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-100">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <ResultIcon
                      className="mt-1 size-6 shrink-0 text-emerald-600 dark:text-emerald-400 sm:size-8"
                      aria-hidden="true"
                    />
                    <p className="min-w-0 break-words text-2xl font-semibold leading-snug tabular-nums sm:text-3xl">
                      <span className="block text-lg font-medium text-emerald-800/80 dark:text-emerald-200/80">
                        {result.input} {unitLabels[result.from]} ={" "}
                      </span>
                      <span className="block text-3xl font-bold leading-tight tracking-tight text-emerald-700 dark:text-emerald-300 sm:text-4xl md:text-5xl">
                        {result.formatted} {unitLabels[result.to]}
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

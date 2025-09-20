"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BarChart3 } from "lucide-react"

interface ExpenseSummaryProps {
  totalAmount: number
  expenseCount: number
}

export function ExpenseSummary({ totalAmount, expenseCount }: ExpenseSummaryProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  const averageExpense = expenseCount > 0 ? totalAmount / expenseCount : 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatAmount(totalAmount)}</div>
          <p className="text-xs text-muted-foreground">
            Across {expenseCount} {expenseCount === 1 ? "expense" : "expenses"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Expense</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-accent">{formatAmount(averageExpense)}</div>
          <p className="text-xs text-muted-foreground">Per expense entry</p>
        </CardContent>
      </Card>
    </div>
  )
}

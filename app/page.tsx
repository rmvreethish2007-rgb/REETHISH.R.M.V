"use client"

import { useState, useEffect } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { DailyLimitCard } from "@/components/daily-limit-card"
import { MonthlyIncomeCard } from "@/components/monthly-income-card"

export interface Expense {
  id: string
  title: string
  amount: number
  date: string
  category: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [dailyLimit, setDailyLimit] = useState<number>(0)
  const [monthlyIncome, setMonthlyIncome] = useState<number>(0)

  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
    const savedDailyLimit = localStorage.getItem("dailyLimit")
    if (savedDailyLimit) {
      setDailyLimit(Number.parseFloat(savedDailyLimit))
    }
    const savedMonthlyIncome = localStorage.getItem("monthlyIncome")
    if (savedMonthlyIncome) {
      setMonthlyIncome(Number.parseFloat(savedMonthlyIncome))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem("dailyLimit", dailyLimit.toString())
  }, [dailyLimit])

  useEffect(() => {
    localStorage.setItem("monthlyIncome", monthlyIncome.toString())
  }, [monthlyIncome])

  const addExpense = (expense: Omit<Expense, "id" | "date">) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0], // YYYY-MM-DD format
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const today = new Date().toISOString().split("T")[0]
  const todayExpenses = expenses.filter((expense) => expense.date === today)
  const todaySpent = todayExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format
  const monthlyExpenses = expenses.filter((expense) => expense.date.startsWith(currentMonth))
  const monthlySpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">Daily Expense Tracker</h1>
          <p className="text-muted-foreground text-lg">Keep track of your daily spending with ease</p>
        </header>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ExpenseForm onAddExpense={addExpense} />
            <DailyLimitCard dailyLimit={dailyLimit} todaySpent={todaySpent} onSetDailyLimit={setDailyLimit} />
            <MonthlyIncomeCard
              monthlyIncome={monthlyIncome}
              monthlySpent={monthlySpent}
              onSetMonthlyIncome={setMonthlyIncome}
            />
            <ExpenseSummary totalAmount={totalAmount} expenseCount={expenses.length} />
          </div>

          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
          </div>
        </div>
      </div>
    </div>
  )
}

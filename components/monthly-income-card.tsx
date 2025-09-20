"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PiggyBank, Edit3, Check, X, TrendingUp, TrendingDown } from "lucide-react"

interface MonthlyIncomeCardProps {
  monthlyIncome: number
  monthlySpent: number
  onSetMonthlyIncome: (income: number) => void
}

export function MonthlyIncomeCard({ monthlyIncome, monthlySpent, onSetMonthlyIncome }: MonthlyIncomeCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [inputValue, setInputValue] = useState(monthlyIncome.toString())

  const handleSave = () => {
    const newIncome = Number.parseFloat(inputValue)
    if (!isNaN(newIncome) && newIncome >= 0) {
      onSetMonthlyIncome(newIncome)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setInputValue(monthlyIncome.toString())
    setIsEditing(false)
  }

  const remainingBudget = monthlyIncome - monthlySpent
  const spentPercentage = monthlyIncome > 0 ? (monthlySpent / monthlyIncome) * 100 : 0
  const isOverBudget = monthlySpent > monthlyIncome && monthlyIncome > 0

  const getStatusColor = () => {
    if (monthlyIncome === 0) return "bg-gray-500"
    if (isOverBudget) return "bg-red-500"
    if (spentPercentage > 80) return "bg-orange-500"
    if (spentPercentage > 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getStatusText = () => {
    if (monthlyIncome === 0) return "Set your monthly income"
    if (isOverBudget) return "Over budget!"
    if (spentPercentage > 80) return "Budget running low"
    if (spentPercentage > 60) return "Moderate spending"
    return "On track"
  }

  const currentMonth = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })

  return (
    <Card className="mb-6 border-2 border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <PiggyBank className="h-5 w-5 text-primary" />
          Monthly Budget - {currentMonth}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="monthly-income" className="text-sm font-medium">
              Monthly Income
            </Label>
            {!isEditing ? (
              <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="h-6 px-2">
                <Edit3 className="h-3 w-3" />
              </Button>
            ) : (
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={handleSave} className="h-6 px-2 text-green-600">
                  <Check className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCancel} className="h-6 px-2 text-red-600">
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>

          {isEditing ? (
            <Input
              id="monthly-income"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter monthly income"
              className="text-lg font-semibold"
              min="0"
              step="0.01"
            />
          ) : (
            <div className="text-2xl font-bold text-primary">
              ₹{monthlyIncome.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </div>
          )}
        </div>

        {monthlyIncome > 0 && (
          <>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Monthly Spent</span>
                <span className="font-medium">
                  ₹{monthlySpent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <Progress
                value={Math.min(spentPercentage, 100)}
                className="h-2"
                style={
                  {
                    "--progress-background": getStatusColor(),
                  } as React.CSSProperties
                }
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{spentPercentage.toFixed(1)}% used</span>
                <span>
                  ₹{Math.abs(remainingBudget).toLocaleString("en-IN", { minimumFractionDigits: 2 })}{" "}
                  {isOverBudget ? "over" : "left"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Badge
                variant={isOverBudget ? "destructive" : spentPercentage > 80 ? "secondary" : "default"}
                className="flex items-center gap-1"
              >
                {isOverBudget ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                {getStatusText()}
              </Badge>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

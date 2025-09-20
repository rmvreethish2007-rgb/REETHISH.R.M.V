"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Target, Edit3, Check, X, AlertTriangle } from "lucide-react"

interface DailyLimitCardProps {
  dailyLimit: number
  todaySpent: number
  onSetDailyLimit: (limit: number) => void
}

export function DailyLimitCard({ dailyLimit, todaySpent, onSetDailyLimit }: DailyLimitCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [limitInput, setLimitInput] = useState(dailyLimit.toString())

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  const handleSaveLimit = () => {
    const newLimit = Number.parseFloat(limitInput)
    if (!isNaN(newLimit) && newLimit >= 0) {
      onSetDailyLimit(newLimit)
      setIsEditing(false)
    }
  }

  const handleCancelEdit = () => {
    setLimitInput(dailyLimit.toString())
    setIsEditing(false)
  }

  const progressPercentage = dailyLimit > 0 ? Math.min((todaySpent / dailyLimit) * 100, 100) : 0
  const isOverLimit = todaySpent > dailyLimit && dailyLimit > 0
  const isNearLimit = progressPercentage >= 80 && !isOverLimit

  return (
    <Card className="mb-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Daily Spending Limit</CardTitle>
        <Target className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-4">
        {isEditing ? (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Enter daily limit"
              value={limitInput}
              onChange={(e) => setLimitInput(e.target.value)}
              className="text-sm"
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSaveLimit} className="flex-1">
                <Check className="h-3 w-3 mr-1" />
                Save
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancelEdit} className="flex-1 bg-transparent">
                <X className="h-3 w-3 mr-1" />
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">{dailyLimit > 0 ? formatAmount(dailyLimit) : "No limit set"}</div>
                <p className="text-xs text-muted-foreground">Daily budget</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                <Edit3 className="h-3 w-3 mr-1" />
                Edit
              </Button>
            </div>

            {dailyLimit > 0 && (
              <>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Today's spending</span>
                    <span className={isOverLimit ? "text-destructive font-medium" : ""}>
                      {formatAmount(todaySpent)}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Remaining: {formatAmount(Math.max(0, dailyLimit - todaySpent))}</span>
                    <span>{progressPercentage.toFixed(0)}%</span>
                  </div>
                </div>

                {isOverLimit && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    <span className="text-sm text-destructive font-medium">
                      Over budget by {formatAmount(todaySpent - dailyLimit)}
                    </span>
                  </div>
                )}

                {isNearLimit && !isOverLimit && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-500/10 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm text-yellow-700 font-medium">Approaching daily limit</span>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

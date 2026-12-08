
"use client";

import React, { useState } from "react";
import RadioButton from "../UI/RadioButton";
import Button from "../UI/Button";

export type ConsentAnswer = "yes" | "no";

export interface ConsentQuestion {
  id: string;
  question: string;
  disabled?: boolean;
}

export type ConsentAnswers = Record<string, ConsentAnswer>;

interface ConsentFormProps {
  title?: string;
  description?: string;
  questions: ConsentQuestion[];
  value?: ConsentAnswers;
  defaultValue?: ConsentAnswers;
  onChange?: (answers: ConsentAnswers) => void;
  onSubmit?: (answers: ConsentAnswers) => void;
  disabled?: boolean;
  readOnly?: boolean;
  showSubmitButton?: boolean;
  submitLabel?: string;
  requireAll?: boolean;
  className?: string;
}

export default function ConsentForm({
  title = "Consent & Authorization",
  description = "Please review the following permissions and select your preference.",
  questions,
  value,
  defaultValue = {},
  onChange,
  onSubmit,
  disabled = false,
  readOnly = false,
  showSubmitButton = true,
  submitLabel = "Submit Consent",
  requireAll = true,
  className = "",
}: ConsentFormProps) {
  const [internalAnswers, setInternalAnswers] =
    useState<ConsentAnswers>(defaultValue);

  const [submitted, setSubmitted] = useState(false);

  // Controlled or uncontrolled mode
  const answers = value ?? internalAnswers;

  const isDisabled = disabled || readOnly;

  const handleChange = (id: string, answer: ConsentAnswer) => {
    if (isDisabled) return;

    const updatedAnswers = {
      ...answers,
      [id]: answer,
    };

    if (value === undefined) {
      setInternalAnswers(updatedAnswers);
    }

    setSubmitted(false);
    onChange?.(updatedAnswers);
  };

  const unanswered = questions.filter(
    (question) =>
      !question.disabled &&
      !answers[question.id]
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (disabled || readOnly) return;

    if (requireAll && unanswered.length > 0) {
      setSubmitted(true);
      return;
    }

    onSubmit?.(answers);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full space-y-5 ${className}`}
    >
      {/* Header */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {questions.map((item, index) => {
          const questionDisabled = isDisabled || !!item.disabled;

          return (
            <div
              key={item.id}
              className={`rounded-xl border border-gray-200 bg-white p-4 sm:p-5 ${
                questionDisabled ? "opacity-60" : ""
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                {/* Question */}
                <div className="flex gap-3 flex-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                    {index + 1}
                  </span>

                  <p className="text-sm leading-6 font-medium text-gray-700">
                    {item.question}
                  </p>
                </div>

                {/* Radio Options */}
                <div className="sm:min-w-57.5">
                  <RadioButton
                    name={`consent-${item.id}`}
                    value={answers[item.id] || ""}
                    onChange={(val) =>
                      handleChange(item.id, val as ConsentAnswer)
                    }
                    disabled={questionDisabled}
                    direction="horizontal"
                    options={[
                      {
                        label: "Yes, I agree",
                        value: "yes",
                      },
                      {
                        label: "No, do not share",
                        value: "no",
                      },
                    ]}
                  />
                </div>
              </div>

              {/* Validation */}
              {submitted &&
                !item.disabled &&
                !answers[item.id] && (
                  <p className="mt-3 ml-10 text-xs text-red-500">
                    Please select Yes or No.
                  </p>
                )}
            </div>
          );
        })}
      </div>

      {/* Submit */}
      {showSubmitButton && !readOnly && (
        <div className="flex justify-end border-t border-gray-200 pt-4">
          <Button
            type="submit"
            disabled={disabled}
          >
            {submitLabel}
          </Button>
        </div>
      )}
    </form>
  );
}

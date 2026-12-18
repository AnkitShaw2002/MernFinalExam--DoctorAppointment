"use client";

import { memo, useCallback, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { FieldValues } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { DynamicInputProps } from "@/features/typescript/interface/component.interface";

function DynamicInput<T extends FieldValues>({
  label,
  name,
  register,
  error,
  placeholder,
  type = "text",
  required,
  loading,
  autoComplete,
  minLength,
  inputMode,
  Icon,
}: DynamicInputProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const errorId = `${String(name)}-error`;
  const togglePassword = useCallback(
    () => setShowPassword((visible) => !visible),
    [],
  );
  const inputClassName = `h-11 ${Icon ? "pl-10" : ""} ${isPassword ? "pr-11" : ""}`;
  return (
    <div className="grid gap-2">
      <Label htmlFor={String(name)}>
        {label}
        {required && <span className="ml-1 text-primary">*</span>}
      </Label>
      {type === "textarea" ? (
        <Textarea
          id={String(name)}
          disabled={loading}
          required={required}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...register(name)}
        />
      ) : (
        <div className="relative">
          {Icon && (
            <Icon
              aria-hidden="true"
              className="absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
          )}
          <Input
            id={String(name)}
            type={isPassword ? (showPassword ? "text" : "password") : type}
            disabled={loading}
            autoComplete={autoComplete}
            minLength={minLength}
            inputMode={inputMode}
            required={required}
            placeholder={placeholder}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className={`${inputClassName} bg-background text-foreground`}
            {...register(name)}
          />
          {isPassword && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={loading}
              onClick={togglePassword}
              className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </Button>
          )}
        </div>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default memo(DynamicInput) as typeof DynamicInput;

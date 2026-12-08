
import React, {
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  useId,
  useState,
} from "react";
import { Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";
import { FiHash } from "react-icons/fi";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
  icon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      label,
      error,
      success = false,
      disabled = false,
      required = false,
      readOnly = false,
      placeholder = " ", // floating label support
      icon = <FiHash />,
      className = "",
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const id = useId();
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;
    const hasStatus = !!error || success;

    const getBorderColor = () => {
      if (error) return "border-red-500 focus:ring-red-200";
      if (success) return "border-green-500 focus:ring-green-200";
      if (isFocused) return "border-blue-500 focus:ring-blue-200";
      return "border-gray-400 focus:ring-blue-200";
    };

    const getLabelColor = () => {
      if (error) return "text-red-500";
      if (success) return "text-green-600";
      if (isFocused) return "text-blue-600";
      return "text-gray-600";
    };

    // right padding: password toggle + status icon ke hisab se
    const rightPadding = ["pr-3", "pr-9 md:pr-10", "pr-16 md:pr-20"][
      (isPassword ? 1 : 0) + (hasStatus ? 1 : 0)
    ];

    // left padding: icon box (40px / 48px) + 8px gap
    const leftPadding = icon ? "pl-10 md:pl-13" : "pl-3";

    return (
      <div className={`w-full ${error ? "pb-1" : "pb-3 md:pb-4"}`}>
        {/* FIELD WRAPPER (icons/label isi ke respect me center hote hain) */}
        <div className="relative w-full">
          {/* LEFT ICON + DIVIDER */}
          {icon && (
            <div className="absolute inset-y-0 left-0 w-8 md:w-10 flex items-center justify-center pointer-events-none text-gray-500">
              {/* svg ka size force: lucide aur react-icons dono ke liye chalega */}
              <span className="flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4 md:[&_svg]:w-5 md:[&_svg]:h-4.5 [&_svg]:shrink-0">
                {icon}
              </span>

              {/* DIVIDER */}
              <span className="absolute right-0 top-1/2 -translate-y-1/2 h-6 md:h-8 w-px bg-gray-400" />
            </div>
          )}

          {/* INPUT */}
          <input
            ref={ref}
            id={id}
            type={inputType}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            readOnly={readOnly}
            aria-invalid={!!error}
            aria-required={required}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            className={`peer w-full border rounded-md transition-all outline-none
              py-2 text-sm md:py-[9px] md:text-base
              ${leftPadding} ${rightPadding}
              ${success ? "bg-green-50" : "bg-white"}
              placeholder:text-transparent
              focus:placeholder:italic
              focus:placeholder:text-xs md:focus:placeholder:text-sm
              focus:placeholder:text-gray-400
              ${getBorderColor()}
              focus:ring-1
              disabled:bg-gray-100 disabled:cursor-not-allowed
              ${className}
            `}
            {...props}
          />

          {/* FLOATING LABEL */}
          {label && (
            <label
              htmlFor={id}
              className={`
                absolute px-1 bg-white pointer-events-none
                transition-all duration-200
                -translate-y-1/2
                ${icon ? "left-9 md:left-[50px]" : "left-2 md:left-2.5"}
                ${getLabelColor()}
                top-1/2 text-xs md:text-base
                peer-focus:top-0 peer-focus:text-xs peer-focus:font-medium md:peer-focus:text-sm
                peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs
                peer-not-placeholder-shown:font-medium md:peer-not-placeholder-shown:text-sm
              `}
            >
              {label} {required && <span className="text-red-500">*</span>}
            </label>
          )}

          {/* RIGHT ICONS */}
          <div className="absolute inset-y-0 right-0 pr-2.5 md:pr-3 flex items-center gap-1.5 md:gap-2">
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-600 hover:text-gray-800"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <Eye className="w-4 h-4 md:w-5 md:h-5" />
                ) : (
                  <EyeOff className="w-4 h-4 md:w-5 md:h-5" />
                )}
              </button>
            )}

            {error ? (
              <AlertCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-500" />
            ) : (
              success && (
                <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-500" />
              )
            )}
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="mt-1 md:mt-1.5 text-[11px] md:text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="h-3 w-3 md:h-3.5 md:w-3.5 shrink-0" />
            {error}x
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
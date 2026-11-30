import type { FormRule } from 'antd'

/** Biến hàm validate dùng chung (lib/form-validation.ts) thành rule của antd Form */
export function toRule(validate: (value: unknown) => string | null): FormRule {
  return {
    validator: (_, value) => {
      const error = validate(value)
      return error ? Promise.reject(new Error(error)) : Promise.resolve()
    },
  }
}

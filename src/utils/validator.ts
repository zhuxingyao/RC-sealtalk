/** 验证规则集合 */
export interface IRules {
  [key: string]: {
    /**
     * 错误提示
     */
    message: string;
    /**
     * 是否必填
     */
    required?: boolean;
    /**
     * 自定义验证规则，返回布尔类型
     * @param value 
     */
    validator?: (value: any) => boolean;
  }[];
}

/**
 * 检查参数是否为字符串
 * 只做类型检查，不做长度检查，故当字符串长度为 0，结果依然为 true
 * @param value
 */
export const isString = (value: unknown) => typeof value === 'string';
/**
 * 检测参数是否为布尔值
 * @param value
 */
export const isBoolean = (value: unknown) => typeof value === 'boolean';
/**
 * 检查参数是否为 number 数据
 * @param value
 */
export const isNumber = (value: unknown) => typeof value === 'number' && !Number.isNaN(value);
/**
 * 检查参数是否为数组
 * 只做类型检查，不做长度检查
 * 如 UnitArray、BufferArray 等也属于数组
 * @param arr
 */
export const isArray = (arr: unknown) => Object.prototype.toString.call(arr).indexOf('Array') !== -1;
/**
 * 检查参数是否为 ArrayBuffer
 * @param arr
 */
export const isArrayBuffer = (arr: unknown) => Object.prototype.toString.call(arr) === '[object ArrayBuffer]';
/**
 * 检查参数是否为长度非 0 的字符串
 * @param str
 */
export const notEmptyString = (str: string) => isString(str) && str.length > 0;
/**
 * 检查参数是否为长度非 0 的数组
 * @param str
 */
export const notEmptyArray = (arr: any[]) => isArray(arr) && arr.length > 0;
/**
 * 检查参数是否为对象
 * @param val
 */
export const isObject = (val: any): boolean => Object.prototype.toString.call(val) === '[object Object]';
/**
 * 检查参数是否为函数
 * @param val
 */
export const isFunction = (val: any): boolean => Object.prototype.toString.call(val) === '[object Function]';
/**
 * 检查参数是否为undefined
 * @param val
 */
// IE 下 undefined 为 Object
export const isUndefined = (val: any): boolean => val === undefined
  || Object.prototype.toString.call(val) === '[object Undefined]';
/**
 * 检查参数是否为 null
*/
export const isNull = (val: any): boolean => Object.prototype.toString.call(val) === '[object Null]';
/**
 * 检查参数是否为有效 http(s) 协议 url
 * @param value
 */
export const isHttpUrl = (value: any) => isString(value) && /https?:\/\//.test(value);

/**
 * 检查对象不为空
 * @param val
*/
export const notEmptyObject = (val: Object): boolean => {
  for (let key in val) {
    if (Object.prototype.hasOwnProperty.call(val, key)) {
      return true;
    }
  }
  return false;
};

export const validateFormData = (formData: { [key: string]: any }, rules: IRules) => {
  const errors: { [key: string]: string } = {};

  for (const field in rules) {
    for (const rule of rules[field]) {
      if (rule.required && !formData[field]) {
        errors[field] = rule.message;
        break;
      }

      if (rule.validator && !rule.validator(formData[field])) {
        errors[field] = rule.message;
        break;
      }
    }
  }

  return errors;
}
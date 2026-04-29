// Позволяет импортировать обычные CSS-файлы
declare module "*.css";

// Позволяет импортировать SCSS
declare module "*.scss";

// Если будешь использовать CSS Modules (у тебя есть .module.scss)
declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export default classes;
}
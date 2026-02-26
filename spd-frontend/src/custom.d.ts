//Arquivo necessário pro Tailwind/Css funcionar com TypeScript/não dar um erro

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

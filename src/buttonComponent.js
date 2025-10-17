import "./App.css";
export default function ButtonComponent({children}) {
  return (
    <div>
      <button class="button">{children}</button>
    </div>
  );
}

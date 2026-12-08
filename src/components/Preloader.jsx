/* The name fills in once per visit, then fades away */
export default function Preloader({ done }) {
  return (
    <div id="preloader" className={done ? 'is-done' : undefined} aria-hidden="true">
      <span className="preloader-text">Francesco Presti</span>
    </div>
  );
}

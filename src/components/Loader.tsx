export default function Loader({ go }: { go: boolean }) {
  return (
    <div id="ld" className={go ? "go" : ""} aria-hidden="true">
      <div>
        <b>
          <span>NANCY</span>
          <span style={{ animationDelay: ".1s", color: "var(--ac)" }}>.</span>
        </b>
        <i />
      </div>
    </div>
  );
}

type TProps = {
  isMenu: boolean;
  setMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function MenuButton({ isMenu, setMenu }: TProps) {
  function handleToggle() {
    setMenu((s) => {
      const next = !s;
      setMenu?.(next);
      return next;
    });
  }

  return (
    <button
      type="button"
      aria-label={isMenu ? "Close menu" : "Open menu"}
      aria-expanded={isMenu}
      className={`menu-btn ${isMenu ? "open" : ""}`}
      onClick={handleToggle}
    >
      <div className="line line1" />
      <div className="line line2" />
    </button>
  );
}

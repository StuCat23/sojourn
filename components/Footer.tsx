export default function Footer() {
  return (
    <footer className="border-t border-[#E8DCC8]/6 bg-[#0D0D0D] py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-14">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="font-serif text-lg tracking-[0.22em] text-[#E8DCC8]/65">
              SOJOURN
            </p>
            <p className="mt-0.5 font-mono text-[9px] tracking-[0.18em] text-[#A08060]/45">
              Every trip deserves to be remembered.
            </p>
          </div>
          <p className="font-mono text-[9px] tracking-[0.18em] text-[#A08060]/35">
            © {new Date().getFullYear()} SOJOURN. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}

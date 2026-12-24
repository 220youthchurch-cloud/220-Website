const GlassButton = ({ label, className = '', ...props }) => (
  <button
    type='button'
    aria-label={label}
    className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#08131f]/50 text-white backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-[#2c6598] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
    {...props}
  />
)

export default GlassButton

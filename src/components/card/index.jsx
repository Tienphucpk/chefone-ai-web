function Card(props) {
  const { variant, extra, children, ...rest } = props;
  return (
    <div
      className={`!z-5 relative flex flex-col rounded-[24px] border border-gray-200/75 bg-[#FDFCF9] bg-clip-border shadow-3xl shadow-shadow-500 transition-all duration-200 dark:border-white/10 dark:!bg-navy-800 dark:text-white dark:shadow-none ${extra}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;

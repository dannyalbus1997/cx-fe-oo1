import Link from "next/link";

export const CommonLink = (props: any) => {
  const {
    href,
    as,
    children,
    replace,
    scroll,
    prefetch,
    shallow,
    locale,
    ...rest
  } = props;

  return (
    <Link
      href={href}
      as={as}
      replace={replace}
      scroll={scroll}
      prefetch={prefetch}
      shallow={shallow}
      locale={locale}
      onClick={(e: any) => {
        e?.stopPropagation();
      }}
      {...rest}
    >
      {children}
    </Link>
  );
};

export default CommonLink;

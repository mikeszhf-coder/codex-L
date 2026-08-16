export const siteConfig = {
  siteUrl: "https://szforevertime.com",
  brandName: "Forever Time",
  companyName: "Shenzhen Forever Time Co., Ltd.",
  email: "tracy@szhfwatch.com",
  phone: {
    display: "+86 158 1866 9741",
    href: "tel:+8615818669741",
  },
  whatsapp: {
    display: "+86 158 1866 9741",
    href: "https://wa.me/8615818669741",
  },
  address: "Shenzhen, Guangdong, China",
  mapEmbedUrl: "https://www.google.com/maps?q=Shenzhen%2C%20Guangdong%2C%20China&output=embed",
  socialLinks: {},
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

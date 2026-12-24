import { FaFacebookF as Facebook, FaInstagram as Instagram, FaLinkedinIn as Linkedin, FaYoutube as Youtube } from "react-icons/fa6";

export const contact = {
  email: "info@aarezglobal.com",
  phone: "+92 333 4222267",
  phoneHref: "+923334222267",
  address: "MM Alam Road, Block L, Gulberg 2, Lahore, Pakistan",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=MM%20Alam%20Road%2C%20Block%20L%2C%20Gulberg%202%2C%20Lahore",
};

export const socialProfiles = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
];


export const whatsappMessage = "Hello Aarez Global, I would like to enquire about your business migration, investment and immigration services. Could you please guide me regarding the available options and consultation process? Thank you.";
export const whatsappHref = `https://wa.me/${contact.phoneHref.slice(1)}?text=${encodeURIComponent(whatsappMessage)}`;

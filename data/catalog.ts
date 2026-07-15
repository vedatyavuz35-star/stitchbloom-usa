export const ETSY_SHOP_URL = "https://stitchbloomusa.etsy.com";
export type CategorySlug = "snap-frames" | "embroidery-stands" | "scroll-frames" | "fabrics" | "stitchable-towels" | "accessories";
export type Product = { id:string; slug:string; name:string; brand:string; category:CategorySlug; shortDescription:string; image:string; additionalImages:string[]; etsyUrl:string; featured:boolean; available:boolean; };
export const categories:{slug:CategorySlug; name:string; description:string; seo:string; image:string}[] = [
 {slug:"snap-frames",name:"Snap Frames",description:"Practical tension frames for cross stitch and embroidery projects.",seo:"Shop premium snap frames and needlework frame supplies from StitchBloom USA.",image:"/images/snap-frames.svg"},
 {slug:"embroidery-stands",name:"Embroidery Stands",description:"Hands-free stitching support for more comfortable sessions.",seo:"Discover embroidery stands and cross stitch stands selected for everyday stitchers.",image:"/images/stands.svg"},
 {slug:"scroll-frames",name:"Scroll Frames",description:"Classic scroll-frame options for larger needlework projects.",seo:"Browse scroll frames for cross stitch, embroidery, and needlework projects.",image:"/images/scroll-frames.svg"},
 {slug:"fabrics",name:"Fabrics",description:"Foundational fabrics for thoughtful cross stitch and embroidery work.",seo:"Explore cross stitch fabrics and embroidery fabrics available through StitchBloom USA.",image:"/images/fabrics.svg"},
 {slug:"stitchable-towels",name:"Stitchable Towels",description:"Giftable towels ready for personalized stitched details.",seo:"Find stitchable towels for cross stitch, embroidery gifts, and handmade projects.",image:"/images/towels.svg"},
 {slug:"accessories",name:"Accessories",description:"Helpful accessories that keep stitching organized and enjoyable.",seo:"Shop needlework accessories for cross stitch and embroidery through StitchBloom USA.",image:"/images/accessories.svg"}
];
export const products:Product[] = [
 {id:"p1",slug:"nurge-snap-frame",name:"Nurge Snap Frame",brand:"Nurge",category:"snap-frames",shortDescription:"A sturdy project frame option for maintaining fabric tension while stitching.",image:"/images/snap-frames.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:true,available:true},
 {id:"p2",slug:"calin-embroidery-stand",name:"CALIN Embroidery Stand",brand:"CALIN",category:"embroidery-stands",shortDescription:"Hands-free support for cross stitch and embroidery projects.",image:"/images/stands.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:true,available:true},
 {id:"p3",slug:"wooden-scroll-frame",name:"Wooden Scroll Frame",brand:"Hobianna",category:"scroll-frames",shortDescription:"A classic frame style for larger counted cross stitch and embroidery pieces.",image:"/images/scroll-frames.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:true,available:true},
 {id:"p4",slug:"cross-stitch-fabric",name:"Cross Stitch Fabric",brand:"Hobianna",category:"fabrics",shortDescription:"Neutral needlework fabric placeholders ready to map to your exact Etsy listings.",image:"/images/fabrics.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:true,available:true},
 {id:"p5",slug:"stitchable-kitchen-towel",name:"Stitchable Kitchen Towel",brand:"StitchBloom USA",category:"stitchable-towels",shortDescription:"A practical stitchable towel format for personalized handmade gifts.",image:"/images/towels.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:false,available:true},
 {id:"p6",slug:"needlework-accessory-set",name:"Needlework Accessory",brand:"Nurge",category:"accessories",shortDescription:"Useful accessories for organizing and supporting stitching time.",image:"/images/accessories.svg",additionalImages:[],etsyUrl:"PLACEHOLDER_REPLACE_WITH_ETSY_LISTING_URL",featured:false,available:true}
];
export const featuredProducts = products.filter((product)=>product.featured);
export function productsByCategory(slug:CategorySlug){return products.filter((product)=>product.category===slug)}
export function categoryBySlug(slug:string){return categories.find((category)=>category.slug===slug)}
export function isPlaceholderEtsyUrl(url:string){return url.startsWith("PLACEHOLDER_")}

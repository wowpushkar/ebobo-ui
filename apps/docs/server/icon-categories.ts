// Shared facets for the three libraries. Tabler supplies categories, Lucide supplies
// tags, and Hugeicons Free exposes names and aliases. No artwork is stored here.
const tablerGroups: Record<string, string> = {
  Arrows: "Стрелки", Brand: "Бренды", Buildings: "Здания", Charts: "Графики",
  Communication: "Общение", Computers: "Техника", Currencies: "Финансы",
  Database: "Данные", Design: "Дизайн", Development: "Разработка", Devices: "Техника",
  Document: "Файлы", "E-commerce": "Покупки", Electrical: "Техника",
  Food: "Еда", Games: "Игры", Gender: "Люди", Gestures: "Жесты",
  Health: "Здоровье", Letters: "Буквы и цифры", Logic: "Символы", Map: "Карты",
  Math: "Математика", Media: "Медиа", Mood: "Эмоции", Nature: "Природа",
  Numbers: "Буквы и цифры", Photography: "Фото", Shapes: "Фигуры", Sport: "Спорт",
  Symbols: "Символы", System: "Интерфейс", Text: "Текст", Vehicles: "Транспорт",
  "Version control": "Разработка", Weather: "Погода", Zodiac: "Зодиак",
  Animals: "Животные", Badges: "Награды", Extensions: "Разработка", Laundry: "Быт",
};

const groups: [string, RegExp][] = [
  ["Бренды", /brand|github|telegram|twitter|facebook|instagram|google|whatsapp|youtube|figma|linkedin|spotify|tiktok|discord|behance|apple logo|vk|pinterest|microsoft|paypal|dribbble|adobe|android|slack|airbnb|amazon|snapchat|dropbox|twitch|openai|reddit|netflix|hugeicons|bebo|mastodon|forrst|last fm|apple reminder|apple finder|apple news|apple music|apple podcasts|viber|siri|wechat|grok|paypal|payoneer|mollie|wise|dropbox|threads|scribd|behance|airdrop|tailwindcss/],
  ["Стрелки", /arrows?|chevrons?|caret|corner|move|rotate|redo|undo|turn|direction|flip/],
  ["Время", /clock|watch|timer|time|calendar|date|hourglass|alarm|schedule|history|stopwatch/],
  ["Безопасность", /lock|key|secure|security|unlock|shield|password|fingerprint|vault|protection|safe|privacy/],
  ["Люди", /user|users|contact|person|people|man|woman|profile|baby|kid|human|family|team|account|student|boy|girl/],
  ["Общение", /call|message|conversation|mail|chat|comment|telephone|phone|inbox|send|notification|bubble|bell|envelope|megaphone|speech|reply|customer|complaint|announcement|feedback|support/],
  ["Финансы", /money|wallet|cash|coin|dollar|pound|euro|ruble|currency|bitcoin|crypto|bank|credit card|payment|finance|banknote|invoice|receipt|savings|debit|blockchain|coins|dirham|gold|exchange|market|audit|balance|mining|scale|trade|stake/],
  ["Покупки", /shopping|shop|store|delivery|cart|package|shipping|bag|coupon|ecommerce|basket|gift|sale|price|barcode|qr|discount|ticket|product/],
  ["Карты", /map|maps|location|compass|route|globe|navigation|direction|earth|gps|pin|destination|flag|world|waypoints|global|navigator|geo|adventure|explore|trip/],
  ["Графики", /chart|graph|trending|analytics|statistics|diagram|histogram|report|presentation|kanban|workflow|hierarchy/],
  ["Файлы", /file|files|folder|document|book|note|pdf|archive|paper|clipboard|library|notebook|books|newspaper|attachment|license|agreement|passport|id|svg|jpg|rar|zip|png|excel|doc|quiz|learning|elearning|graduation|mortarboard/],
  ["Данные", /database|storage|server|data|hard drive|backup|cloud upload|cloud download|cloud computing|hdd/],
  ["Разработка", /git|code|binary|programming|developer|bug|terminal|web|braces|brackets|debug|cpu|bot|robot|ai|html|css|api|browser|command|artificial intelligence|typescript|xml|html|jsx|rss|seo|test|algorithm/],
  ["Фото", /camera|image|photo|picture|gallery|lens|photography|album|aperture/],
  ["Медиа", /video|audio|music|play|pause|volume|sound|headphones|disc|film|mic|microphone|media|radio|speaker|podcast|tv|playlist|record|movie|skip|go backward|go forward|cd|mp|live|voice|recording/],
  ["Техника", /device|computer|monitor|screen|keyboard|printer|tablet|phone|smartphone|laptop|battery|power|bluetooth|wifi|usb|plug|charger|mobile|modem|cable|router|signal|ipod|airpod|airpods|satellite|simcard|radar|network|internet|circuit|vacuum|fan|headset|earbuds|ev charging|energy|equipment/],
  ["Жесты", /swipe|hand|touch|pointing|drag|gesture|thumbs|finger|click|tap|shaka|hands|hold|clapping/],
  ["Дизайн", /design|palette|brush|paint|color|pen|art|crop|ruler|vector|pencil|layers|canvas|pipette|eraser|shapes|frame|keyframe|pathfinder|layer|keyframes|magic|transparency|stroke|distribute|ungroup|group|structure|brush|colour|sketch/],
  ["Текст", /text|align|paragraph|font|heading|underline|strikethrough|indent|italic|bold|type|quote|format|typography|alphabet|tally|quill|line wrap|character|writing|content/],
  ["Транспорт", /car|train|truck|bus|airplane|plane|bike|bicycle|motorcycle|van|boat|ship|vehicle|taxi|rocket|scooter|traffic|parking|fuel|tram|flight|helicopter|wheel/],
  ["Погода", /sun|cloud|snow|rain|thermometer|moon|storm|weather|fog|wind|lightning|tornado|sunrise|sunset/],
  ["Здоровье", /medical|health|medicine|bone|brain|pulse|hospital|doctor|pill|syringe|virus|dna|bandage|stethoscope|heart pulse|ambulance|tooth|body|leg|tongue|back muscle|ear|nose|wheelchair|clinic|cardiogram|dental|healthcare|aids|ambulance|medical|medicine|lungs|kidney|dna|muscle|test tubes|biohazard|first aid/],
  ["Еда", /food|drink|fruit|coffee|cup|wine|tea|pizza|cake|restaurant|utensils|bottle|beer|fork|burger|glass water|bread|cooking|ice cream|milk|vegetable|kitchen|bowl|honey|corn|popcorn|dish|chocolate|pumpkin|knife|soup|pan|apple|lemon|orange/],
  ["Здания", /building|house|hotel|factory|warehouse|school|office|apartment|church|mosque|castle|tower|landmark|city|university|home|duplex|stairs|brick|court|kaaba/],
  ["Спорт", /sport|football|dumbbell|gym|basketball|fitness|exercise|tennis|soccer|boxing|volleyball|rugby|running|baseball|workout|weight|cricket|dart|billiard|frisbee|golf|gymnastic|roller skate|boxing|boxer|yoga|surfboard|stretching|target|biceps|athlete/],
  ["Награды", /award|medal|trophy|crown|winner|badge|laurel|certificate/],
  ["Игры", /game|gamepad|puzzle|dice|chess|joystick|controller|poker/],
  ["Эмоции", /face|smile|mood|angry|emoji|happy|sad|frown|laugh|crying|confused/],
  ["Животные", /cat|dog|pet|bird|fish|paw|animal|horse|rabbit|turtle|elephant|monkey|duck|bee|rat|lion|snail|butterfly/],
  ["Природа", /plant|flower|tree|nature|water|leaf|leaves|mountain|sprout|forest|ocean|earth|island|planet|fire|eco|flame|waves|soil|astronaut|waterfall|space|black hole|ice|rainbow|desert|landscape/],
  ["Быт", /chair|furniture|bed|bath|shirt|clothes|sofa|laundry|door|lightbulb|lamp|shower|washing|toilet|hanger|hammer|wrench|tools|dress|sneaker|tie|underpants|wardrobe|cabinet|pillow|bookshelf|desk|tank top|candelier|anvil|axe|roller|sleeping|zzz|hammer|luggage/],
  ["Буквы и цифры", /number|numbers|digit|letter|alphabet/],
  ["Математика", /math|calculator|divide|multiply|infinity|percent|equal|sigma|function|fraction|absolute|acute|acceleration|atom|chemistry|flask|multiplication|summation|root|angle|axis|physics/],
  ["Зодиак", /zodiac/],
  ["Интерфейс", /check|tick|search|plus|minus|add|remove|delete|filter|sort|upload|download|menu|cancel|close|copy|settings|setting|toggle|dashboard|view|panel|list|edit|trash|layout|grid|mouse|cursor|loader|refresh|more|login|logout|exit|share|help|alert|warning|link|mark|bookmark|eye|favourite|save|expand|focus|info|notification|resize|zoom|sidebar|window|table|checkmark|x|access|accessibility|adjust|arrange|sorting|task|loading|progress|installing|expand|shrink|gears|insert|input|label|look|focus|orientation|step over/],
  ["Фигуры", /square|circle|triangle|octagon|hexagon|polygon|diamond|shape|rectangle|pentagon|ellipse|cube|sphere|rhombus|rectangular|pyramid|oval|polygon|star|heart/],
];

export function splitName(name: string) {
  return name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .replace(/[\d_-]+/g, " ").trim().toLowerCase();
}

const patterns = groups.map(([name, re]) => ({
  name, match: new RegExp("\\b(?:" + re.source + ")\\b"),
}));

export function categorize(name: string, category?: string, keywords = "") {
  const words = splitName(name);
  if (category && category !== "System") return tablerGroups[category] ?? category;
  return patterns.find((group) => group.match.test(words))?.name ??
    (category ? "Интерфейс" : patterns.find((group) => group.match.test(keywords))?.name ?? "Другое");
}

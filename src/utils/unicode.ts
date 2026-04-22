const normalStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const boldStr = '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵';
const italicStr = '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻0123456789';

const normal = Array.from(normalStr);
const bold = Array.from(boldStr);
const italic = Array.from(italicStr);

const mapChar = (char: string, targetMap: string[]) => {
  const index = normal.indexOf(char);
  return index !== -1 ? targetMap[index] : char;
};

export const toBold = (text: string) => Array.from(text).map(c => mapChar(c, bold)).join('');
export const toItalic = (text: string) => Array.from(text).map(c => mapChar(c, italic)).join('');

export const toNormal = (text: string) => {
  return Array.from(text).map(c => {
    let index = bold.indexOf(c);
    if (index !== -1) return normal[index];
    index = italic.indexOf(c);
    if (index !== -1) return normal[index];
    return c;
  }).join('');
};

export const specialArrows = ['→', '⇒', '⟶', '⟹', '▶', '►', '➤', '➥', '➞', '🚀', '✅', '💡', '🔥', '📌'];

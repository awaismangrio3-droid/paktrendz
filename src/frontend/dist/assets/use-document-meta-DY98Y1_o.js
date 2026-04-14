import { r as reactExports } from "./index-DXtAS-rr.js";
function useDocumentMeta(title, description) {
  reactExports.useEffect(() => {
    document.title = title ? `${title} | PakTrendz` : "PakTrendz – Premium Online Shopping in Pakistan";
    if (description) {
      let meta = document.querySelector(
        'meta[name="description"]'
      );
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);
}
export {
  useDocumentMeta as u
};

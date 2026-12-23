import Folder from "@/components/play/Folder";
import { Pic } from "@/components/ui/Media";
import Pill from "@/components/ui/Pill";
import { LINKS } from "@/lib/site";
import s from "./GetToKnow.module.css";

export default function GetToKnow() {
  return (
    <section className={s.section}>
      <div className={s.stage}>
        <Pic name="know/matcha" alt="" className={`${s.item} ${s.matcha}`} />
        <Pic name="know/camera" alt="" className={`${s.item} ${s.camera}`} />
        <Pic name="know/passport" alt="" className={`${s.item} ${s.passport}`} />
        <Pic name="know/plane" alt="" className={`${s.item} ${s.plane}`} />
        <Pic name="know/figma" alt="" className={`${s.item} ${s.figma}`} />
        <Pic name="know/cards" alt="" className={`${s.item} ${s.cards}`} />
        <Pic name="know/doll" alt="" className={`${s.item} ${s.doll}`} />
        <div className={s.folder}>
          <Folder
            label="@Serenainux"
            meta="Instagram"
            title="Design Content Creator"
            cover="folder/instagram-cover"
            photos={["folder/instagram-1", "folder/instagram-2", "folder/instagram-3"]}
            href={LINKS.contentCreator}
          />
        </div>
        <div className={s.text}>
          <h2 className="t-h2">Get to know me :)</h2>
          <p>Or not, TLDR: I&apos;m somewhat passionate.</p>
          <Pill href="/about-me">About me</Pill>
        </div>
      </div>
    </section>
  );
}

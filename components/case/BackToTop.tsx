import { ArrowUp } from "@/components/ui/icons";
import s from "./BackToTop.module.css";

export default function BackToTop() {
  return (
    <a href="#header" className={s.button}>
      <span className={s.icon}><ArrowUp size={24} /></span>
      <span className={s.text}>Back to top</span>
    </a>
  );
}

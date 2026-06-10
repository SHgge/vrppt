import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

export type Slide = { src: string; alt?: string };

/**
 * Accessible photo lightbox (keyboard nav, focus trap, mobile swipe + pinch
 * zoom) from yet-another-react-lightbox. Loaded lazily — its JS/CSS only ship
 * when a parent first opens a photo.
 */
export default function PhotoLightbox({
  open,
  index,
  slides,
  onClose,
}: {
  open: boolean;
  index: number;
  slides: Slide[];
  onClose: () => void;
}) {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom, Counter]}
      counter={{ container: { style: { top: "unset", bottom: 0 } } }}
      styles={{
        container: {
          backgroundColor: "rgba(6,5,26,0.88)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        },
      }}
      animation={{ fade: 280, swipe: 380 }}
      carousel={{ finite: slides.length <= 1, padding: "16px" }}
    />
  );
}

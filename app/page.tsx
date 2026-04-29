export default function Page() {
  const videos = [
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478245/video16_szirod.mov",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478218/video15_igobul.mov",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478216/video2_vqgvs5.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478214/video12_yemisf.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478207/video5_v4e7od.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478198/video7_jqdztj.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478197/video1_odueot.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478190/video13_ay1p8y.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478186/video3_mvoq48.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478181/video6_scs4vh.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478174/video8_fq3pdv.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478171/video10_aitqaq.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478167/video4_be6c4p.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478166/video11_n3a5is.mp4",
  "https://res.cloudinary.com/dim7wssz1/video/upload/v1777478163/video9_rdsgiy.mp4"
];
return (
    <div style={{ padding: 20 }}>
      <h1>Kasak Portfolio</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "12px"
      }}>
        {videos.map((v, i) => (
          <video
            key={i}
            src={v}
            controls
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", borderRadius: "12px" }}
          />
        ))}
      </div>
    </div>
  );
}

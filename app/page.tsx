"use client";

import { useEffect, useRef, useState } from "react";

const trainingSparks = Array.from({ length: 6 }, (_, index) => ({
  id: index,
  top: `${25 + index * 8}%`,
  left: `${35 + index * 6}%`,
  animationDelay: `${index * 0.7}s`
}));

const gardenFlowers = Array.from({ length: 7 }, (_, index) => ({
  id: index,
  bottom: `${10 + index * 6}%`,
  left: `${18 + index * 10}%`
}));

export default function Page() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <main>
      <section className="scene scene--intro">
        <div className="split">
          <div>
            <span className="scene__caption">Opening Scene</span>
            <h2>सुनहरी सुबह का आनंदगढ़</h2>
            <div className="scene__birds" aria-hidden="true">
              <span>चहक</span>
              <span>चहक</span>
              <span>चहक</span>
            </div>
            <p>
              सुबह का समय है। सूरज की किरणें सुनहरे महल पर चमक रही हैं। पक्षियों की
              चहचहाहट चारों तरफ गूंज रही है। आनंदगढ़ नाम के राज्य में खुशहाली का राज
              था। वहाँ की राजकुमारी आर्या अपनी सुंदरता और दया के लिए पूरे राज्य में
              प्रसिद्ध थी। और उसी राज्य में रहता था एक बहादुर युवक — वीर।
            </p>
            <p className="scene__dialogue">
              Narrator (Voice Over): बहुत समय पहले, आनंदगढ़ नाम के राज्य में खुशहाली का
              राज था।
            </p>
          </div>
          <figure className="illustration" aria-hidden="true">
            <div className="illustration__sun" />
            <div className="illustration__palace" />
            <div className="illustration__birds">
              <span className="illustration__bird" />
              <span className="illustration__bird" />
              <span className="illustration__bird" />
            </div>
          </figure>
        </div>
        <footer>
          <span>पृष्ठभूमि संगीत:</span>
          <p>शांत, शाही धुन हवा में घुली हुई है जो महल की सुबह को और भी सुनहरा बना देती है।</p>
        </footer>
      </section>

      <section className="scene scene--training">
        <div className="split">
          <div>
            <span className="scene__caption">Scene 2 · Training Ground</span>
            <h2>वीर की तलवारबाजी</h2>
            <p>
              वीर तलवार के जोरदार और सटीक वार का अभ्यास कर रहा है। उनके पास बैठा उनका
              दोस्त बोलू — एक छोटा नीला तोता — निरंतर टिपण्णी कर रहा है। हर वार के साथ
              धूल उड़ती है और सूरज की किरणें उनकी तलवार पर चमकती हैं।
            </p>
            <p className="scene__dialogue">
              बोलू (मजेदार आवाज में): अरे वीर! तलवार धीरे चला, कहीं फिर से खुद के पैर पे
              मत मार लेना!<br />
              वीर (हँसते हुए): बोलू, इस बार नहीं! अब मैं पहले से ज्यादा तेज और मजबूत हूँ।<br />
              बोलू: हाँ हाँ, तुम तो वीर हो ना, वीर “महाराज”!
            </p>
          </div>
          <figure className="illustration training-illustration" aria-hidden="true">
            <div className="illustration__sun" />
            <div className="illustration__palace" />
            <div className="illustration__hero" />
            {trainingSparks.map((spark) => (
              <span
                key={spark.id}
                className="illustration__spark"
                style={{
                  top: spark.top,
                  left: spark.left,
                  animationDelay: spark.animationDelay
                }}
              />
            ))}
          </figure>
        </div>
        <footer>
          <span>मूड:</span>
          <p>ऊर्जा, हँसी और दृढ़ता की लहर — वीर की तैयारी आने वाली चुनौतियों का संकेत है।</p>
        </footer>
      </section>

      <section className="scene scene--garden">
        <div className="split">
          <div>
            <span className="scene__caption">Scene 3 · Palace Garden</span>
            <h2>राजकुमारी आर्या और उत्सव</h2>
            <p>
              शाही बाग़ में सुगंधित फूल खिले हुए हैं। आर्या और वीर फूलों की पगडंडी पर
              साथ चलते हुए आगामी फसल उत्सव की तैयारियों की बात कर रहे हैं। हल्की हवा में
              उनके वस्त्र लहरा रहे हैं।
            </p>
            <p className="scene__dialogue">
              राजकुमारी आर्या: वीर, आज राज्य में फसल उत्सव है, तुम आओगे ना?<br />
              वीर: बिलकुल राजकुमारी! आपके बिना उत्सव का क्या मज़ा।
            </p>
            <p>
              Narrator: दोनों की दोस्ती पूरे राज्य में मिसाल थी। लेकिन कोई नहीं जानता था
              कि इस खुशी के पीछे एक बड़ा तूफान आने वाला है।
            </p>
          </div>
          <figure className="illustration garden-illustration" aria-hidden="true">
            <div className="illustration__arch" />
            <div className="illustration__path" />
            {gardenFlowers.map((flower) => (
              <span
                key={flower.id}
                className="illustration__flower"
                style={{
                  bottom: flower.bottom,
                  left: flower.left
                }}
              />
            ))}
          </figure>
        </div>
        <footer>
          <span>अगला अध्याय:</span>
          <p>क्षितिज पर उभरता तूफान — क्या आनंदगढ़ की खुशहाली बनी रह पाएगी?</p>
        </footer>
      </section>

      <audio ref={audioRef} loop preload="auto">
        <source src="https://cdn.pixabay.com/audio/2022/07/26/audio_f9152cf5b4.mp3" type="audio/mpeg" />
      </audio>

      <aside className="audio-player" role="group" aria-label="संगीत नियंत्रक">
        <div>
          <strong>शांत शाही धुन</strong>
          <div>{isPlaying ? "चल रहा है" : "रुका हुआ"}</div>
        </div>
        <button type="button" onClick={toggleAudio}>
          {isPlaying ? "रोकें" : "चालू करें"}
        </button>
      </aside>
    </main>
  );
}

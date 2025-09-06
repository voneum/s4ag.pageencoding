import { EncodingTypes, PageEncoding } from './PageEncoding'


let encodingType: EncodingTypes = EncodingTypes.None;

const buttons = {
  [EncodingTypes.Base64]: document.getElementById("encodeBtnBase64"),
  [EncodingTypes.ROT13]: document.getElementById("encodeBtnRot13"),
  [EncodingTypes.Reverse]: document.getElementById("encodeBtnReverse"),
};

function updateButtonLabels(active: EncodingTypes) {
  for (const [typeKey, btn] of Object.entries(buttons)) {
    if (!btn) continue;

    const type = typeKey as EncodingTypes;

    let textContent: string;

    if (type === "Reverse") {
      // Special labeling for Reverse
      textContent = active === type ? "Forwards" : "Reverse";
    } else {
      // Standard Encode/Decode for Base64 and ROT13
      textContent = active === type ? `${type} Decode` : `${type} Encode`;
    }

    btn.textContent = textContent;
  }
}


for (const [type, btn] of Object.entries(buttons)) {
  btn?.addEventListener("click", () => {
    const appDiv = document.querySelector<HTMLDivElement>("#app");
    if (!appDiv) return;

    if (encodingType === type) {
      // decode + reset
      PageEncoding.DecodeWordsInElement(appDiv);
      encodingType = EncodingTypes.None;
    } else {
      // reset old state, set new encoding, encode
      PageEncoding.DecodeWordsInElement(appDiv);
      encodingType = type as EncodingTypes;
      PageEncoding.EncodeWordsInElement(appDiv, encodingType);
    }

    updateButtonLabels(encodingType);
  });
}


// initialize labels
updateButtonLabels(EncodingTypes.None);



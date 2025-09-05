import { EncodingTypes, PageEncoding } from './PageEncoding'


let encodingType: EncodingTypes = EncodingTypes.None;

const buttons = {
  [EncodingTypes.Base64]: document.getElementById("encodeBtnBase64"),
  [EncodingTypes.ROT13]: document.getElementById("encodeBtnRot13"),
  [EncodingTypes.Reverse]: document.getElementById("encodeBtnReverse"),
};

function updateButtonLabels(active: EncodingTypes) {
  for (const [type, btn] of Object.entries(buttons)) {
    if (!btn) continue;
    console.log(type, active, btn);

    let textContent = "";

    switch (active) {
      case 'Base64':
        textContent = active === type ? `${type} Decode` : `${type} Encode`;
        break;
      case 'ROT13':
        textContent = active === type ? `${type} Decode` : `${type} Encode`;
        break;
      case 'Reverse':
        textContent = active === type ? `Forwards` : `${type} Reverse`;
        break;
      case 'None':
        textContent = `${type} Encode`;
        break;
    
      default:
        break;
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



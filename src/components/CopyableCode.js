import { useCallback, useEffect, useRef, useState } from "react";

import MyButton from "./MyButton";

async function copyToClipboard(text) {
  if (navigator?.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

const CopyableCode = ({ title, code }) => {
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef(null);

  const handleCopy = useCallback(async () => {
    try {
      await copyToClipboard(code);
      setIsCopied(true);
    } catch (e) {
      alert("복사에 실패했습니다. 콘솔을 확인해주세요.");
      console.error(e);
    }
  }, [code]);

  useEffect(() => {
    if (!isCopied) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setIsCopied(false);
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isCopied]);

  return (
    <div className="CopyableCode">
      <div className="top">
        <div className="title">{title || "사용 예시"}</div>
        <MyButton text={isCopied ? "복사됨" : "복사"} onClick={handleCopy} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CopyableCode;


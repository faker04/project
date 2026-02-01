import { useEffect, useMemo, useState } from "react";

import MyHeader from "../components/MyHeader";
import MyButton from "../components/MyButton";
import MyInput from "../components/MyInput";
import MyTextarea from "../components/MyTextarea";
import MySelect from "../components/MySelect";
import CopyableCode from "../components/CopyableCode";

const Pub = () => {
  const [text, setText] = useState("텍스트");
  const [date, setDate] = useState(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  });
  const [longText, setLongText] = useState("여기에 여러 줄 텍스트를 입력해요.\n복사/붙여넣기 테스트도 OK.");
  const [selectValue, setSelectValue] = useState("b");

  const selectOptionList = [
    { value: "a", name: "옵션 A" },
    { value: "b", name: "옵션 B" },
    { value: "c", name: "옵션 C" },
  ];

  useEffect(() => {
    const titleElement = document.getElementsByTagName("title")[0];
    titleElement.innerHTML = `감정 일기장 - Pub`;
  }, []);

  const buttonCode = useMemo(
    () => `import MyButton from "../components/MyButton";

<MyButton text={"기본"} onClick={() => {}} />
<MyButton text={"긍정"} type={"positive"} onClick={() => {}} />
<MyButton text={"부정"} type={"negative"} onClick={() => {}} />`,
    []
  );

  const inputCode = useMemo(
    () => `import MyInput from "../components/MyInput";

<MyInput
  className="input_date"
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>`,
    []
  );

  const textareaCode = useMemo(
    () => `import MyTextarea from "../components/MyTextarea";

<MyTextarea
  placeholder="여기에 입력"
  value={longText}
  onChange={(e) => setLongText(e.target.value)}
/>`,
    []
  );

  const selectCode = useMemo(
    () => `import MySelect from "../components/MySelect";

const optionList = [
  { value: "a", name: "옵션 A" },
  { value: "b", name: "옵션 B" },
  { value: "c", name: "옵션 C" },
];

<MySelect
  value={selectValue}
  onChange={setSelectValue}
  optionList={optionList}
  className="MySelect"
/>`,
    []
  );

  return (
    <div className="PubPage">
      <MyHeader headText="Pub (컴포넌트 모음)" />

      <section className="PubSection">
        <h4>MyButton</h4>
        <div className="PubPreviewRow">
          <div className="PubPreview">
            <div className="PubStack">
              <MyButton text={"기본"} onClick={() => alert("기본 클릭")} />
              <MyButton
                text={"긍정"}
                type={"positive"}
                onClick={() => alert("긍정 클릭")}
              />
              <MyButton
                text={"부정"}
                type={"negative"}
                onClick={() => alert("부정 클릭")}
              />
            </div>
          </div>
          <CopyableCode title="사용 코드" code={buttonCode} />
        </div>
      </section>

      <section className="PubSection">
        <h4>MyInput (date)</h4>
        <div className="PubPreviewRow">
          <div className="PubPreview">
            <MyInput
              className="input_date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <div className="PubHint">현재 값: {date}</div>
          </div>
          <CopyableCode title="사용 코드" code={inputCode} />
        </div>
      </section>

      <section className="PubSection">
        <h4>MyTextarea</h4>
        <div className="PubPreviewRow">
          <div className="PubPreview">
            <MyTextarea
              placeholder="여기에 입력"
              value={longText}
              onChange={(e) => setLongText(e.target.value)}
            />
            <div className="PubHint">글자 수: {longText.length}</div>
          </div>
          <CopyableCode title="사용 코드" code={textareaCode} />
        </div>
      </section>

      <section className="PubSection">
        <h4>MySelect</h4>
        <div className="PubPreviewRow">
          <div className="PubPreview">
            <MySelect
              value={selectValue}
              onChange={setSelectValue}
              optionList={selectOptionList}
              className="MySelect"
            />
            <div className="PubHint">선택 값: {selectValue}</div>
          </div>
          <CopyableCode title="사용 코드" code={selectCode} />
        </div>
      </section>

      <section className="PubSection">
        <h4>샘플 텍스트</h4>
        <div className="PubPreviewRow">
          <div className="PubPreview">
            <MyInput value={text} onChange={(e) => setText(e.target.value)} />
            <div className="PubHint">현재 값: {text}</div>
          </div>
          <CopyableCode
            title="사용 코드"
            code={`import MyInput from "../components/MyInput";

<MyInput value={text} onChange={(e) => setText(e.target.value)} />`}
          />
        </div>
      </section>
    </div>
  );
};

export default Pub;


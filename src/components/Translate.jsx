import { useEffect, useState } from "react";
import { chooseLanguage } from "./language";

const Translate = () => {

  const[text, setText] = useState();
  const[output, setOutput] = useState("");
  const[language, setLanguage] = useState("hi")


  useEffect(() => {
    const data = fetch("https://api.ptpinstitute.com/api/translator/", {
      method : "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({"text":text, "source":"en", "dest":language})
      }).then(resp => resp.json())
      .then(data => {setOutput(data.translated)
    })

  }, [text, language]);

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 pb-4 border-b">
        🌍 Translator
      </h1>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Input Box */}
        <div className="flex-1 bg-gray-50 p-4 rounded-xl shadow-sm">
          <label className="block mb-2 text-sm font-medium text-gray-600">
            Enter Text
          </label>
          <textarea
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type text here..."
          ></textarea>
        </div>

        {/* Output */}
        <div className="flex-1 bg-gray-50 p-4 rounded-xl shadow-sm flex flex-col justify-between">
          
          <div className="mb-3">
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Translate to
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400">
                {
                  chooseLanguage.map((lan) => (
                    <option key={lan.id} value={lan.value}>{lan.lang}</option>
                  ))
                }
            </select>

          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Translated Text
            </label>
            <textarea
              className="w-full border rounded-lg p-3 bg-white"
              rows={10}
              value={output}
              placeholder="Translation will appear here..."
              readOnly
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Translate;

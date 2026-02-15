import { ArrowRightLeftIcon, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const languages = [
	{ code: "en", name: "Inglês" },
	{ code: "es", name: "Espanhol" },
	{ code: "fr", name: "Francês" },
	{ code: "de", name: "Alemão" },
	{ code: "zh", name: "Chinês" },
	{ code: "ja", name: "Japonês" },
	{ code: "ru", name: "Russo" },
	{ code: "pt", name: "Português" },
	{ code: "it", name: "Italiano" },
	{ code: "ko", name: "Coreano" },
	{ code: "ar", name: "Árabe" },
	{ code: "he", name: "Hebraico" },
	{ code: "el", name: "Grego" },
	{ code: "sv", name: "Sueco" },
	{ code: "nb", name: "Norueguês" },
];

function App() {
	const [srcLang, setSrcLang] = useState("pt");
	const [targetLang, setTargetLang] = useState("en");
	const [srcText, setSrcText] = useState("");
	const [translatedText, setTranslatedText] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (srcText) {
			const delay = setTimeout(() => {
				handleTranslate();
			}, 500);

			return () => clearTimeout(delay);
		}
	}, [srcText, srcLang, targetLang]);

	const handleTranslate = async () => {
		setIsLoading(true);
		setError("");
		try {
			const response = await fetch(
				`https://api.mymemory.translated.net/get?q=${srcText}&langpair=${srcLang}|${targetLang}`,
			);

			if (!response.ok) {
				throw new Error(`HTTP error: ${response.status}`);
			}

			const data = await response.json();
			setTranslatedText(data.responseData.translatedText);
		} catch (err) {
			if (err.name !== "AbortError") {
				setError("Erro ao traduzir o texto.");
			}
		} finally {
			setIsLoading(false);
		}
	};

	const swipeTranslate = () => {
		setSrcLang(targetLang);
		setTargetLang(srcLang);
		setSrcText(translatedText);
		setTranslatedText("");
		setError("");
	};

	return (
		<div className="min-h-screen bg-background flex flex-col">
			<header className="bg-white shadow-sm">
				<div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2">
					<Languages className="text-blue-500" />
					<h1 className="text-headerColor text-2xl font-bold">
						Tradutor DevClub
					</h1>
				</div>
			</header>

			<main className="flex-grow flex items-start justify-center px-4 py-8">
				<div className="w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden">
					<div className="flex items-center justify-between p-4 border-b border-gray-200">
						<select
							value={srcLang}
							onChange={(e) => setSrcLang(e.target.value)}
							className="text-sm text-textColor bg-transparent border-none focus:outline-none cursor-pointer"
						>
							{languages.map((lang) => (
								<option key={lang.code} value={lang.code}>
									{lang.name}
								</option>
							))}
						</select>

						<button
							type="button"
							onClick={swipeTranslate}
							className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
						>
							<ArrowRightLeftIcon className="w-4 h-4 text-textColor" />
						</button>

						<select
							value={targetLang}
							onChange={(e) => setTargetLang(e.target.value)}
							className="text-sm text-textColor bg-transparent border-none focus:outline-none cursor-pointer"
						>
							{languages.map((lang) => (
								<option key={lang.code} value={lang.code}>
									{lang.name}
								</option>
							))}
						</select>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
						<div className="p-4">
							<textarea
								value={srcText}
								onChange={(e) => setSrcText(e.target.value)}
								placeholder="Digite o texto a ser traduzido..."
								className="w-full h-40 text-lg text-textColor bg-transparent resize-none border-none outline-none"
							/>
						</div>

						<div className="p-4 relative bg-secondaryBackground border-l border-gray-200">
							{isLoading ? (
								<div className="absolute inset-0 flex items-center justify-center">
									<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
								</div>
							) : (
								<p className="text-lg text-textColor">
									{translatedText}
								</p>
							)}
						</div>
					</div>

					{error && (
						<div className="px-4 pb-4">
							<p className="text-red-500 text-sm text-center">{error}</p>
						</div>
					)}
				</div>
			</main>

			<footer className="bg-white border-t border-gray-200 mt-auto">
				<div className="max-w-5xl mx-auto px-4 py-3 text-center text-sm text-textColor">
					&copy; {new Date().getFullYear()} Tradutor DevClub. Desenvolvido por{" "}
					<strong>Nickolas Sales</strong> utilizando{" "}
					<strong className="text-blue-500">React</strong> e{" "}
					<strong className="text-blue-500">Tailwind CSS</strong>.
				</div>
			</footer>
		</div>
	);
}

export default App;

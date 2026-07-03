/**
 * UI message catalogs. `en` is the source of truth; `Messages` is derived from
 * it so every other locale is checked at compile time for missing keys.
 *
 * Unit and category names live alongside their conversion data in
 * `$math/units` rather than here, since they belong with the domain model.
 */

export const en = {
	app: {
		name: 'Precision',
		tagline: 'Engineering calculator, equation solver & converters',
		description:
			'A fast, offline-friendly toolkit for students and engineers: a scientific calculator, an algebra & calculus solver, and probability and unit-conversion tools.'
	},
	nav: {
		scientific: 'Scientific',
		solver: 'Solver',
		tools: 'Probability',
		scientificDesc: 'Advanced scientific & engineering calculator',
		solverDesc: 'Algebra & calculus equation solver',
		toolsDesc: 'Probability, combinatorics & unit converters'
	},
	common: {
		result: 'Result',
		error: 'Error',
		copy: 'Copy',
		copied: 'Copied',
		clear: 'Clear',
		reset: 'Reset',
		calculate: 'Calculate',
		solve: 'Solve',
		convert: 'Convert',
		swap: 'Swap',
		from: 'From',
		to: 'To',
		examples: 'Examples',
		hint: 'Tip',
		close: 'Close',
		history: 'History',
		empty: 'Nothing here yet',
		ans: 'Ans'
	},
	sci: {
		deg: 'DEG',
		rad: 'RAD',
		grad: 'GRAD',
		angleMode: 'Angle unit',
		second: '2nd',
		memory: 'Memory',
		ac: 'AC',
		del: 'DEL',
		historyTitle: 'History',
		historyEmpty: 'Your calculations will appear here',
		keyboardHint: 'Tip: type directly with your keyboard — Enter evaluates, Esc clears.'
	},
	solver: {
		title: 'Equation & Calculus Solver',
		subtitle: 'Solve equations, differentiate, integrate, simplify, expand and factor.',
		operation: 'Operation',
		op: {
			solve: 'Solve equation',
			derivative: 'Derivative',
			integral: 'Integral',
			simplify: 'Simplify',
			expand: 'Expand',
			factor: 'Factor'
		},
		expression: 'Expression',
		variable: 'Variable',
		placeholderSolve: 'x^2 - 5x + 6 = 0',
		placeholderExpr: 'x^3 - 2x + 1',
		solutions: 'Solutions',
		noRealSolutions: 'No real solutions',
		result: 'Result',
		errParse: 'Could not read that expression — check the syntax.',
		errVar: 'Enter the variable to work with.',
		errUnsolvable: 'Could not solve this one symbolically.'
	},
	prob: {
		tabProbability: 'Probability',
		tabConverter: 'Converter',
		factorial: 'Factorial',
		permutations: 'Permutations',
		combinations: 'Combinations',
		nPr: 'nPr',
		nCr: 'nCr',
		n: 'n',
		r: 'r',
		k: 'k',
		basic: 'Simple probability',
		favorable: 'Favorable outcomes',
		total: 'Total outcomes',
		probability: 'Probability',
		odds: 'Odds in favor',
		percent: 'Percent',
		binomial: 'Binomial distribution',
		trials: 'Trials (n)',
		successes: 'Successes (k)',
		successProb: 'Success probability (p)',
		exactly: 'P(X = k)',
		atMost: 'P(X ≤ k)',
		atLeast: 'P(X ≥ k)',
		mean: 'Mean',
		variance: 'Variance',
		normal: 'Normal distribution',
		normMean: 'Mean (μ)',
		normSd: 'Std. deviation (σ)',
		value: 'Value (x)',
		pdf: 'Density f(x)',
		cdfLeft: 'P(X ≤ x)',
		zScore: 'Z-score'
	},
	convert: {
		category: 'Category',
		value: 'Value',
		result: 'Result',
		invalid: 'Enter a number'
	},
	help: {
		title: 'How to use Precision',
		subtitle: 'Three calculators in one. A quick tour:',
		sci: 'Scientific',
		sciBody:
			'Type with your keyboard or tap the keys. Enter evaluates, Esc clears. Switch DEG / RAD / GRAD, use 2nd for inverse functions, and revisit any result from History.',
		solver: 'Solver',
		solverBody:
			'Choose an operation — solve, derivative, integral, simplify, expand, factor — then enter an expression such as x^2 - 5x + 6 = 0 and the variable. Tap an example to try it instantly.',
		tools: 'Probability & Converter',
		toolsBody:
			'Factorials, permutations, combinations, binomial and normal distributions, plus unit conversion across ten categories. Everything recalculates as you type.',
		installTitle: 'Install & offline',
		installBody:
			'Install Precision for a full-screen app that works without a connection. Use the Install button when it appears, or your browser’s “Add to Home Screen”.',
		gotIt: 'Got it'
	},
	footer: {
		designedBy: 'Designed & Developed by Danial Bakhtiari',
		website: 'Website',
		source: 'Source',
		rights: 'All rights reserved.'
	},
	a11y: {
		toggleTheme: 'Toggle light and dark theme',
		toggleLang: 'Switch language',
		primaryNav: 'Calculator modes',
		help: 'How to use',
		install: 'Install app'
	}
};

export type Messages = typeof en;

export const fa: Messages = {
	app: {
		name: 'Precision',
		tagline: 'ماشین‌حساب مهندسی، حل‌کننده معادلات و مبدل واحدها',
		description:
			'جعبه‌ابزاری سریع و برون‌خط برای دانشجویان و مهندسان: ماشین‌حساب علمی، حل‌کننده جبر و حسابان، و ابزارهای احتمال و تبدیل واحد.'
	},
	nav: {
		scientific: 'علمی',
		solver: 'حل معادله',
		tools: 'احتمال',
		scientificDesc: 'ماشین‌حساب علمی و مهندسی پیشرفته',
		solverDesc: 'حل‌کننده معادلات جبری و حسابان',
		toolsDesc: 'احتمال، ترکیبیات و مبدل واحدها'
	},
	common: {
		result: 'نتیجه',
		error: 'خطا',
		copy: 'کپی',
		copied: 'کپی شد',
		clear: 'پاک کردن',
		reset: 'بازنشانی',
		calculate: 'محاسبه',
		solve: 'حل کن',
		convert: 'تبدیل',
		swap: 'جابه‌جایی',
		from: 'از',
		to: 'به',
		examples: 'مثال‌ها',
		hint: 'نکته',
		close: 'بستن',
		history: 'تاریخچه',
		empty: 'هنوز چیزی اینجا نیست',
		ans: 'پاسخ'
	},
	sci: {
		deg: 'درجه',
		rad: 'رادیان',
		grad: 'گرادیان',
		angleMode: 'یکای زاویه',
		second: '2nd',
		memory: 'حافظه',
		ac: 'پاک',
		del: 'حذف',
		historyTitle: 'تاریخچه',
		historyEmpty: 'محاسبات شما اینجا نمایش داده می‌شود',
		keyboardHint: 'نکته: مستقیم با صفحه‌کلید تایپ کنید — Enter محاسبه و Esc پاک می‌کند.'
	},
	solver: {
		title: 'حل معادله و حسابان',
		subtitle: 'حل معادلات، مشتق‌گیری، انتگرال، ساده‌سازی، بسط و تجزیه.',
		operation: 'عملیات',
		op: {
			solve: 'حل معادله',
			derivative: 'مشتق',
			integral: 'انتگرال',
			simplify: 'ساده‌سازی',
			expand: 'بسط',
			factor: 'تجزیه'
		},
		expression: 'عبارت',
		variable: 'متغیر',
		placeholderSolve: 'x^2 - 5x + 6 = 0',
		placeholderExpr: 'x^3 - 2x + 1',
		solutions: 'جواب‌ها',
		noRealSolutions: 'جواب حقیقی ندارد',
		result: 'نتیجه',
		errParse: 'خواندن عبارت ممکن نشد — نحو را بررسی کنید.',
		errVar: 'متغیر موردنظر را وارد کنید.',
		errUnsolvable: 'این مورد به‌صورت نمادین حل نشد.'
	},
	prob: {
		tabProbability: 'احتمال',
		tabConverter: 'مبدل',
		factorial: 'فاکتوریل',
		permutations: 'جایگشت',
		combinations: 'ترکیب',
		nPr: 'nPr',
		nCr: 'nCr',
		n: 'n',
		r: 'r',
		k: 'k',
		basic: 'احتمال ساده',
		favorable: 'حالت‌های مطلوب',
		total: 'کل حالت‌ها',
		probability: 'احتمال',
		odds: 'نسبت شانس',
		percent: 'درصد',
		binomial: 'توزیع دوجمله‌ای',
		trials: 'تعداد آزمایش (n)',
		successes: 'موفقیت‌ها (k)',
		successProb: 'احتمال موفقیت (p)',
		exactly: 'P(X = k)',
		atMost: 'P(X ≤ k)',
		atLeast: 'P(X ≥ k)',
		mean: 'میانگین',
		variance: 'واریانس',
		normal: 'توزیع نرمال',
		normMean: 'میانگین (μ)',
		normSd: 'انحراف معیار (σ)',
		value: 'مقدار (x)',
		pdf: 'چگالی f(x)',
		cdfLeft: 'P(X ≤ x)',
		zScore: 'امتیاز Z'
	},
	convert: {
		category: 'دسته‌بندی',
		value: 'مقدار',
		result: 'نتیجه',
		invalid: 'یک عدد وارد کنید'
	},
	help: {
		title: 'راهنمای استفاده از Precision',
		subtitle: 'سه ماشین‌حساب در یک برنامه. یک مرور سریع:',
		sci: 'علمی',
		sciBody:
			'با صفحه‌کلید تایپ کنید یا کلیدها را لمس کنید. Enter محاسبه و Esc پاک می‌کند. بین درجه/رادیان/گرادیان جابه‌جا شوید، از 2nd برای توابع معکوس استفاده کنید و هر نتیجه را از تاریخچه ببینید.',
		solver: 'حل معادله',
		solverBody:
			'یک عملیات انتخاب کنید — حل، مشتق، انتگرال، ساده‌سازی، بسط، تجزیه — سپس عبارتی مانند x^2 - 5x + 6 = 0 و متغیر را وارد کنید. برای شروع روی یک مثال بزنید.',
		tools: 'احتمال و مبدل',
		toolsBody:
			'فاکتوریل، جایگشت، ترکیب، توزیع‌های دوجمله‌ای و نرمال، و تبدیل واحد در ده دسته. همه‌چیز هم‌زمان با تایپ محاسبه می‌شود.',
		installTitle: 'نصب و کار برون‌خط',
		installBody:
			'Precision را نصب کنید تا برنامه‌ای تمام‌صفحه داشته باشید که بدون اینترنت هم کار می‌کند. از دکمه نصب استفاده کنید یا از گزینه «افزودن به صفحه اصلی» مرورگر.',
		gotIt: 'متوجه شدم'
	},
	footer: {
		designedBy: 'Designed & Developed by Danial Bakhtiari',
		website: 'وب‌سایت',
		source: 'کد منبع',
		rights: 'تمام حقوق محفوظ است.'
	},
	a11y: {
		toggleTheme: 'تغییر پوستهٔ روشن و تیره',
		toggleLang: 'تغییر زبان',
		primaryNav: 'حالت‌های ماشین‌حساب',
		help: 'راهنمای استفاده',
		install: 'نصب برنامه'
	}
};

export const messages: Record<'en' | 'fa', Messages> = { en, fa };

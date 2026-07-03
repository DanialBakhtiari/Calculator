import type { Locale } from '$i18n';

export interface Unit {
	id: string;
	symbol: string;
	name: Record<Locale, string>;
	/** Multiplier that converts a value in this unit into the category base. */
	toBase: number;
}

export interface Category {
	id: string;
	name: Record<Locale, string>;
	units: Unit[];
	/** Present for non-linear categories (temperature). */
	affine?: true;
}

const u = (id: string, symbol: string, en: string, fa: string, toBase: number): Unit => ({
	id,
	symbol,
	name: { en, fa },
	toBase
});

export const categories: Category[] = [
	{
		id: 'length',
		name: { en: 'Length', fa: 'طول' },
		units: [
			u('m', 'm', 'Meter', 'متر', 1),
			u('km', 'km', 'Kilometer', 'کیلومتر', 1000),
			u('cm', 'cm', 'Centimeter', 'سانتی‌متر', 0.01),
			u('mm', 'mm', 'Millimeter', 'میلی‌متر', 0.001),
			u('um', 'µm', 'Micrometer', 'میکرومتر', 1e-6),
			u('mi', 'mi', 'Mile', 'مایل', 1609.344),
			u('yd', 'yd', 'Yard', 'یارد', 0.9144),
			u('ft', 'ft', 'Foot', 'فوت', 0.3048),
			u('in', 'in', 'Inch', 'اینچ', 0.0254),
			u('nmi', 'nmi', 'Nautical mile', 'مایل دریایی', 1852)
		]
	},
	{
		id: 'mass',
		name: { en: 'Mass', fa: 'جرم' },
		units: [
			u('kg', 'kg', 'Kilogram', 'کیلوگرم', 1),
			u('g', 'g', 'Gram', 'گرم', 0.001),
			u('mg', 'mg', 'Milligram', 'میلی‌گرم', 1e-6),
			u('t', 't', 'Tonne', 'تن', 1000),
			u('lb', 'lb', 'Pound', 'پوند', 0.45359237),
			u('oz', 'oz', 'Ounce', 'اونس', 0.028349523125),
			u('ct', 'ct', 'Carat', 'قیراط', 0.0002)
		]
	},
	{
		id: 'temperature',
		name: { en: 'Temperature', fa: 'دما' },
		affine: true,
		units: [
			u('c', '°C', 'Celsius', 'سلسیوس', 1),
			u('f', '°F', 'Fahrenheit', 'فارنهایت', 1),
			u('k', 'K', 'Kelvin', 'کلوین', 1)
		]
	},
	{
		id: 'area',
		name: { en: 'Area', fa: 'مساحت' },
		units: [
			u('m2', 'm²', 'Square meter', 'مترمربع', 1),
			u('km2', 'km²', 'Square kilometer', 'کیلومترمربع', 1e6),
			u('cm2', 'cm²', 'Square centimeter', 'سانتی‌مترمربع', 1e-4),
			u('ha', 'ha', 'Hectare', 'هکتار', 10000),
			u('acre', 'ac', 'Acre', 'ایکر', 4046.8564224),
			u('ft2', 'ft²', 'Square foot', 'فوت‌مربع', 0.09290304),
			u('mi2', 'mi²', 'Square mile', 'مایل‌مربع', 2589988.110336)
		]
	},
	{
		id: 'volume',
		name: { en: 'Volume', fa: 'حجم' },
		units: [
			u('l', 'L', 'Liter', 'لیتر', 1),
			u('ml', 'mL', 'Milliliter', 'میلی‌لیتر', 0.001),
			u('m3', 'm³', 'Cubic meter', 'مترمکعب', 1000),
			u('gal', 'gal', 'Gallon (US)', 'گالن', 3.785411784),
			u('qt', 'qt', 'Quart (US)', 'کوارت', 0.946352946),
			u('cup', 'cup', 'Cup (US)', 'پیمانه', 0.2365882365),
			u('floz', 'fl oz', 'Fluid ounce (US)', 'اونس مایع', 0.0295735295625)
		]
	},
	{
		id: 'speed',
		name: { en: 'Speed', fa: 'سرعت' },
		units: [
			u('mps', 'm/s', 'Meter / second', 'متر بر ثانیه', 1),
			u('kmh', 'km/h', 'Kilometer / hour', 'کیلومتر بر ساعت', 1000 / 3600),
			u('mph', 'mph', 'Mile / hour', 'مایل بر ساعت', 1609.344 / 3600),
			u('fts', 'ft/s', 'Foot / second', 'فوت بر ثانیه', 0.3048),
			u('knot', 'kn', 'Knot', 'گره دریایی', 1852 / 3600)
		]
	},
	{
		id: 'time',
		name: { en: 'Time', fa: 'زمان' },
		units: [
			u('s', 's', 'Second', 'ثانیه', 1),
			u('ms', 'ms', 'Millisecond', 'میلی‌ثانیه', 0.001),
			u('min', 'min', 'Minute', 'دقیقه', 60),
			u('h', 'h', 'Hour', 'ساعت', 3600),
			u('day', 'd', 'Day', 'روز', 86400),
			u('week', 'wk', 'Week', 'هفته', 604800),
			u('year', 'yr', 'Year', 'سال', 31557600)
		]
	},
	{
		id: 'data',
		name: { en: 'Digital storage', fa: 'داده دیجیتال' },
		units: [
			u('b', 'bit', 'Bit', 'بیت', 1 / 8),
			u('B', 'B', 'Byte', 'بایت', 1),
			u('KB', 'KB', 'Kilobyte', 'کیلوبایت', 1e3),
			u('MB', 'MB', 'Megabyte', 'مگابایت', 1e6),
			u('GB', 'GB', 'Gigabyte', 'گیگابایت', 1e9),
			u('TB', 'TB', 'Terabyte', 'ترابایت', 1e12),
			u('KiB', 'KiB', 'Kibibyte', 'کیبی‌بایت', 1024),
			u('MiB', 'MiB', 'Mebibyte', 'مبی‌بایت', 1048576),
			u('GiB', 'GiB', 'Gibibyte', 'گیبی‌بایت', 1073741824)
		]
	},
	{
		id: 'pressure',
		name: { en: 'Pressure', fa: 'فشار' },
		units: [
			u('pa', 'Pa', 'Pascal', 'پاسکال', 1),
			u('kpa', 'kPa', 'Kilopascal', 'کیلوپاسکال', 1000),
			u('bar', 'bar', 'Bar', 'بار', 100000),
			u('atm', 'atm', 'Atmosphere', 'اتمسفر', 101325),
			u('psi', 'psi', 'Pound / inch²', 'پوند بر اینچ‌مربع', 6894.757293168),
			u('mmhg', 'mmHg', 'Millimeter of mercury', 'میلی‌متر جیوه', 133.322387415)
		]
	},
	{
		id: 'energy',
		name: { en: 'Energy', fa: 'انرژی' },
		units: [
			u('j', 'J', 'Joule', 'ژول', 1),
			u('kj', 'kJ', 'Kilojoule', 'کیلوژول', 1000),
			u('cal', 'cal', 'Calorie', 'کالری', 4.184),
			u('kcal', 'kcal', 'Kilocalorie', 'کیلوکالری', 4184),
			u('wh', 'Wh', 'Watt-hour', 'وات‌ساعت', 3600),
			u('kwh', 'kWh', 'Kilowatt-hour', 'کیلووات‌ساعت', 3600000),
			u('ev', 'eV', 'Electronvolt', 'الکترون‌ولت', 1.602176634e-19)
		]
	},
	{
		id: 'angle',
		name: { en: 'Angle', fa: 'زاویه' },
		units: [
			u('deg', '°', 'Degree', 'درجه', Math.PI / 180),
			u('rad', 'rad', 'Radian', 'رادیان', 1),
			u('grad', 'grad', 'Gradian', 'گرادیان', Math.PI / 200),
			u('turn', 'turn', 'Turn', 'دور', 2 * Math.PI)
		]
	}
];

export function getCategory(id: string): Category | undefined {
	return categories.find((c) => c.id === id);
}

function toCelsius(value: number, unit: string): number {
	if (unit === 'f') return ((value - 32) * 5) / 9;
	if (unit === 'k') return value - 273.15;
	return value;
}

function fromCelsius(celsius: number, unit: string): number {
	if (unit === 'f') return (celsius * 9) / 5 + 32;
	if (unit === 'k') return celsius + 273.15;
	return celsius;
}

/** Convert `value` from `fromId` to `toId` within a category. */
export function convert(categoryId: string, value: number, fromId: string, toId: string): number {
	const category = getCategory(categoryId);
	if (!category) return NaN;

	if (category.affine) {
		return fromCelsius(toCelsius(value, fromId), toId);
	}

	const from = category.units.find((x) => x.id === fromId);
	const to = category.units.find((x) => x.id === toId);
	if (!from || !to) return NaN;
	return (value * from.toBase) / to.toBase;
}

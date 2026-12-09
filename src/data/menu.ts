export type Category = 'coffee' | 'breakfast' | 'bakery' | 'lemonade';

export interface MenuItem {
  id: string;
  category: Category;
  name: string;
  description: string;
  notes: string;
  volume: string;
  price: number;
  image: string;
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Всё меню' },
  { id: 'coffee', label: 'Кофе и матча' },
  { id: 'breakfast', label: 'Завтраки весь день' },
  { id: 'bakery', label: 'Свежая выпечка' },
  { id: 'lemonade', label: 'Авторские лимонады' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'flat-white',
    category: 'coffee',
    name: 'Флэт уайт',
    description: 'Двойной эспрессо и бархатное молоко — наш хит утра.',
    notes: 'Ноты тёмного шоколада, фундука и карамели',
    volume: '200 мл',
    price: 320,
    image:
      'https://images.pexels.com/photos/39576775/pexels-photo-39576775.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'cappuccino',
    category: 'coffee',
    name: 'Капучино на миндальном',
    description: 'Классика на зерне свежей обжарки, плотная молочная пенка.',
    notes: 'Ноты молочного шоколада и печёного молока',
    volume: '180 мл',
    price: 290,
    image:
      'https://images.pexels.com/photos/3154094/pexels-photo-3154094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'matcha',
    category: 'coffee',
    name: 'Матча-латте на льду',
    description: 'Церемониальная матча с холодным молоком и сиропом топинамбура.',
    notes: 'Ноты свежей зелени, сливок и тростникового сахара',
    volume: '300 мл',
    price: 380,
    image:
      'https://images.pexels.com/photos/38345070/pexels-photo-38345070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'espresso-tonic',
    category: 'coffee',
    name: 'Эспрессо-тоник',
    description: 'Освежающий микс эспрессо, тоника и розмарина.',
    notes: 'Ноты цитруса, хвои и бергамота',
    volume: '350 мл',
    price: 360,
    image:
      'https://images.pexels.com/photos/20066398/pexels-photo-20066398.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'avocado-toast',
    category: 'breakfast',
    name: 'Тост с авокадо и яйцом пашот',
    description: 'Хлеб на закваске, авокадо, пашот, томаты конфи и микрозелень.',
    notes: 'Ноты кунжута, лимона и оливкового масла',
    volume: '320 г',
    price: 590,
    image:
      'https://images.pexels.com/photos/5865760/pexels-photo-5865760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'eggs-benedict',
    category: 'breakfast',
    name: 'Яйца Бенедикт',
    description: 'Пашот на бриоши с голландезом и копчёной грудинкой.',
    notes: 'Ноты масла, паприки и сливочного соуса',
    volume: '340 г',
    price: 640,
    image:
      'https://images.pexels.com/photos/13238606/pexels-photo-13238606.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'halloumi-plate',
    category: 'breakfast',
    name: 'Завтрак с халлуми',
    description: 'Обжаренный халлуми, яйца, овощи гриль и пита.',
    notes: 'Ноты средиземноморских трав и копчёностей',
    volume: '360 г',
    price: 690,
    image:
      'https://images.pexels.com/photos/5836619/pexels-photo-5836619.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'pistachio-croissant',
    category: 'bakery',
    name: 'Фисташковый круассан',
    description: 'Ремесленный круассан с фисташковым кремом — хит века.',
    notes: 'Ноты фисташки, мёда и слоёного теста',
    volume: '120 г',
    price: 320,
    image:
      'https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'classic-croissant',
    category: 'bakery',
    name: 'Круассан классический',
    description: 'Тесто 48-часовой холодной ферментации, сливочное масло 82%.',
    notes: 'Ноты сливочного масла, орехов и карамели',
    volume: '110 г',
    price: 240,
    image:
      'https://images.pexels.com/photos/30853716/pexels-photo-30853716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'pastry-basket',
    category: 'bakery',
    name: 'Ассорти из выпечки',
    description: 'Подборка дня: круассан, синнабон и булочка с корицей.',
    notes: 'Ноты корицы, ванили и миндаля',
    volume: '280 г',
    price: 560,
    image:
      'https://images.pexels.com/photos/7405059/pexels-photo-7405059.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'mint-lemonade',
    category: 'lemonade',
    name: 'Лимонад «Мята и лимон»',
    description: 'Домашний лимонад с мятой, лаймом и льдом.',
    notes: 'Ноты мяты, лайма и сахарного тростника',
    volume: '400 мл',
    price: 300,
    image:
      'https://images.pexels.com/photos/8042740/pexels-photo-8042740.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'sun-lemonade',
    category: 'lemonade',
    name: 'Лимонад «Солнечный»',
    description: 'Цитрус, мёд и розмарин — авторский микс лета.',
    notes: 'Ноты грейпфрута, мёда и розмарина',
    volume: '400 мл',
    price: 320,
    image:
      'https://images.pexels.com/photos/18187120/pexels-photo-18187120.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type MoodId = 'morning' | 'classic' | 'fresh';

export interface QuizOption {
  id: MoodId;
  label: string;
  hint: string;
}

export const quizOptions: QuizOption[] = [
  { id: 'morning', label: 'Бодрое утро', hint: 'крепко и ярко' },
  { id: 'classic', label: 'Нежная классика', hint: 'с молоком' },
  { id: 'fresh', label: 'Освежающий', hint: 'и необычный' },
];

export interface QuizResult {
  name: string;
  description: string;
  notes: string;
  price: number;
  image: string;
}

export const quizResults: Record<MoodId, QuizResult> = {
  morning: {
    name: 'Двойной фильтр-эспрессо',
    description:
      'Наш бариста готовит его на светлом зерне Эфиопии — яркая кислотность и плотное тело, чтобы зарядиться на весь день.',
    notes: 'Ноты чернослива, какао и чёрного чая',
    price: 290,
    image:
      'https://images.pexels.com/photos/23915879/pexels-photo-23915879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  classic: {
    name: 'Капучино на овсяном',
    description:
      'Мягкая классика с бархатной пенкой на овсяном молоке и зерном Бразилии — уют в каждой чашке.',
    notes: 'Ноты молочного шоколада, овсянки и фундука',
    price: 340,
    image:
      'https://images.pexels.com/photos/2318033/pexels-photo-2318033.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  fresh: {
    name: 'Матча-эспрессо «Зелёный уголок»',
    description:
      'Неожиданный микс церемониальной матчи и эспрессо с апельсиновым сиропом — свежо и очень необычно.',
    notes: 'Ноты апельсина, зелёного чая и какао',
    price: 390,
    image:
      'https://images.pexels.com/photos/32529470/pexels-photo-32529470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
};

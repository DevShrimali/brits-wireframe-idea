export interface Event {
  id: string;
  title: string;
  artist: string;
  venue: string;
  city: string;
  date: string;
  time: string;
  price: number;
  image: string;
  category: "Concerts" | "Cinema" | "Clubbing" | "Student" | "Comedy";
  isFeatured?: boolean;
  isTrending?: boolean;
  isSoldOut?: boolean;
}

export const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "After Hours: Midnight Session",
    artist: "The Weeknd",
    venue: "Madison Square Garden",
    city: "New York",
    date: "Sat, Jun 15",
    time: "9:00 PM",
    price: 120,
    image: "https://images.unsplash.com/photo-1665035212282-3e117d618b36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2R8ZW58MXx8fHwxNzgwOTEwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Concerts",
    isFeatured: true,
    isTrending: true,
  },
  {
    id: "2",
    title: "Indie Rock Night",
    artist: "Arctic Monkeys",
    venue: "Brooklyn Steel",
    city: "New York",
    date: "Sun, Jun 16",
    time: "8:00 PM",
    price: 65,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsfGVufDF8fHx8MTc4MTAzNzc5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Concerts",
    isTrending: true,
  },
  {
    id: "3",
    title: "Techno Basement",
    artist: "Charlotte de Witte",
    venue: "The Warehouse",
    city: "Los Angeles",
    date: "Fri, Jun 21",
    time: "11:00 PM",
    price: 45,
    image: "https://images.unsplash.com/photo-1578736641330-3155e606cd40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMGNsdWIlMjBkYW5jZXxlbnwxfHx8fDE3ODEwMzc3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Clubbing",
    isFeatured: true,
  },
  {
    id: "4",
    title: "Interstellar: 10th Anniversary",
    artist: "Christopher Nolan",
    venue: "IMAX Theater",
    city: "Chicago",
    date: "Thu, Jun 20",
    time: "7:00 PM",
    price: 25,
    image: "https://images.unsplash.com/photo-1608170825938-a8ea0305d46c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyfGVufDF8fHx8MTc4MTAzNzc5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Cinema",
  },
  {
    id: "5",
    title: "Rooftop Summer Bash",
    artist: "Various Artists",
    venue: "The Standard Rooftop",
    city: "Miami",
    date: "Sat, Jun 22",
    time: "4:00 PM",
    price: 35,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMHJvb2Z0b3B8ZW58MXx8fHwxNzgwOTEwMzI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Clubbing",
    isTrending: true,
  },
  {
    id: "6",
    title: "Student Night Fever",
    artist: "University Social",
    venue: "The Student Union",
    city: "Austin",
    date: "Wed, Jun 19",
    time: "10:00 PM",
    price: 15,
    image: "https://images.unsplash.com/photo-1514525253344-f81bcd000126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwcGFydHl8ZW58MXx8fHwxNzgwOTEwMzI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Student",
  }
];

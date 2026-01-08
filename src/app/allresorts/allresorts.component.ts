import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollAnimationDirective } from '../scroll-animation.directive';

interface Resort {
    id: string;
    name: string;
    country: string;
    terrain: string;
    price: number;
    rating: number;
    image: string;
}

@Component({
    selector: 'app-allresorts',
    standalone: true,
    imports: [CommonModule, FormsModule, ScrollAnimationDirective],
    templateUrl: './allresorts.component.html',
    styleUrl: './allresorts.component.scss'
})
export class AllresortsComponent implements OnInit {
    resorts: Resort[] = [];
    filteredResorts: Resort[] = [];
    selectedCountry: string = 'All Countries';
    selectedTerrain: string = 'All Terrains';

    countries: string[] = [];

    // Specific high-quality location images (Unsplash IDs)
    private locationImageIds: Record<string, string> = {
        'Paris': 'AofcIDFaraI',
        'New York': '5omwAMDxmkU',
        'Maldives': 'xPsFXsbXJRg',
        'Tokyo': 'layMbSJ3YOE',
        'Santorini': 'kZat9Gzg5Uk',
        'Dubai': '6l4BcKqypV0',
        'London': 'Oja2ty_9ZLM',
        'Bali': 'd6UowAqKGqs',
        'Swiss Alps': 'fspuxewGm1E',
        'Rome': 'VFRTXGw1VjU',
        'Sydney': '7Zb7kUyQg1E',
        'Cairo': 'ONVA6s03hg8',
        'Rio de Janeiro': 'CErddu-JwKw',
        'Cape Town': 'byUDvQhsh4U',
        'Kyoto': 'b2Pi2ZW2ZEc',
        'Barcelona': 'hVhfqhDYciU',
        'Amalfi Coast': 'FzWgOFutT64',
        'Phuket': 'Of_u2aPwugw',
        'Aspen': 'Mfs7pUEOIgg', // Mountain
        'Machu Picchu': 'ln5drpv_ImI',
        'Venice': 'hFXZ5cNFKBA',
        'Istanbul': 'Uq_65Xj4YCQ',
        'Hong Kong': '0G_5q-3FfVQ'
    };

    private realResortData: Record<string, { regions: string[]; names: string[]; terrain: string }> = {
        'United States': {
            terrain: 'Mixed',
            regions: ['Maui', 'Aspen', 'Miami', 'New York', 'Napa Valley', 'Las Vegas', 'Key West', 'Jackson Hole'],
            names: ['The Grand Wailea', 'Four Seasons Maui', 'The Plaza', 'Bellagio', 'Amangani', 'The Breakers', 'Post Ranch Inn', 'The Ritz-Carlton Naples', 'Waldorf Astoria Beverly Hills', 'The St. Regis Aspen', 'Faena Hotel Miami Beach', 'The Venetian', 'Enchantment Resort', 'Montage Laguna Beach', 'Acqualina Resort', 'Wynn Las Vegas', 'The Boulders', 'Salamander Resort', 'Hotel del Coronado', 'The Greenbrier', 'The Broadmoor']
        },
        'Canada': {
            terrain: 'Mountain',
            regions: ['Whistler', 'Banff', 'Toronto', 'Vancouver', 'Montreal', 'Lake Louise'],
            names: ['Fairmont Chateau Lake Louise', 'Four Seasons Whistler', 'Fairmont Banff Springs', 'Rosewood Hotel Georgia', 'Fogo Island Inn', 'The Ritz-Carlton Toronto', 'Fairmont Pacific Rim', 'Wickaninnish Inn', 'Sonora Resort', 'Clayoquot Wilderness Lodge', 'Emerald Lake Lodge', 'Fairmont Le Château Frontenac', 'Shangri-La Vancouver', 'Hotel X Toronto', 'Manoir Hovey', 'Trout Point Lodge', 'Spirit Ridge', 'Sparkling Hill Resort', 'Fox Harb\'r Resort', 'The Westin Resort Whistler']
        },
        'Mexico': {
            terrain: 'Beach',
            regions: ['Cancun', 'Tulum', 'Cabo San Lucas', 'Puerto Vallarta', 'Riviera Maya', 'Mexico City'],
            names: ['Rosewood Mayakoba', 'One&Only Palmilla', 'Las Ventanas al Paraiso', 'Waldorf Astoria Los Cabos', 'Banyan Tree Cabo Marques', 'Hotel Xcaret', 'Nizuc Resort & Spa', 'Grand Velas Riviera Maya', 'Le Blanc Spa Resort', 'Viceroy Riviera Maya', 'Montage Los Cabos', 'Four Seasons Punta Mita', 'Esperanza', 'The Cape', 'Chable Yucatan', 'Secrets Maroma Beach', 'Banyan Tree Mayakoba', 'Cala de Mar', 'Imanta Resorts', 'Zadún']
        },
        'Costa Rica': {
            terrain: 'Forest',
            regions: ['Guanacaste', 'Arenal', 'Papagayo', 'Manuel Antonio', 'Monteverde'],
            names: ['Four Seasons Peninsula Papagayo', 'Nayara Springs', 'Tabacon Thermal Resort', 'Andaz Costa Rica', 'The Springs Resort', 'Hacienda AltaGracia', 'Pacuare Lodge', 'El Mangroove', 'W Costa Rica', 'Westin Reserva Conchal', 'Hotel Makanda', 'Arenas Del Mar', 'Lapa Rios Lodge', 'Kura Boutique Hotel', 'Oxygen Jungle Villas', 'Rio Perdido', 'Santa Teresa Juara', 'Florblanca', 'Latitude 10', 'Kasiiya Papagayo']
        },
        'Brazil': {
            terrain: 'Beach',
            regions: ['Rio de Janeiro', 'Trancoso', 'São Paulo', 'Bahia', 'Amazon'],
            names: ['Copacabana Palace', 'Hotel Fasano Rio', 'UXUA Casa Hotel', 'Ponta dos Ganchos', 'Kenoa Resort', 'Txai Resort', 'Hotel Unique', 'Palacio Tangara', 'Emiliano Rio', 'Nannai Resort', 'Belmond Hotel das Cataratas', 'Carmel Taiba', 'Fasano Angra dos Reis', 'Vila Kalango', 'Essenza Hotel', 'DPNY Beach Hotel', 'Tivoli Ecoresort', 'Miramar by Windsor', 'Fairmont Rio', 'Botanique Hotel']
        },
        'Argentina': {
            terrain: 'Mountain',
            regions: ['Buenos Aires', 'Mendoza', 'Patagonia', 'Bariloche'],
            names: ['Alvear Palace Hotel', 'Llao Llao Resort', 'The Vines Resort & Spa', 'Cavas Wine Lodge', 'Faena Hotel Buenos Aires', 'Palacio Duhau', 'Park Hyatt Mendoza', 'Arakur Ushuaia', 'Las Balsas', 'Entre Cielos', 'Casa de Uco', 'Eolo Patagonia', 'Los Cauquenes', 'Grace Cafayate', 'El Casco Art Hotel', 'Correntoso Lake & River Hotel', 'Loi Suites Iguazu', 'Gran Melia Iguazu', 'Hilton Buenos Aires', 'Four Seasons Buenos Aires']
        },
        'Chile': {
            terrain: 'Mountain',
            regions: ['Santiago', 'Atacama', 'Patagonia', 'Valparaiso'],
            names: ['Tierra Atacama', 'Explora Patagonia', 'The Singular Patagonia', 'Alto Atacama', 'Vira Vira', 'W Santiago', 'Awasi Atacama', 'Explora Rapa Nui', 'Vik Chile', 'Hotel Awa', 'Noi Vitacura', 'Nayara Alto Atacama', 'Hotel Cumbres', 'Mandarin Oriental Santiago', 'Remota', 'Tierra Chiloé', 'Palacio Astoreca', 'Casa Higueras', 'Hotel Antumalal', 'Puyuhuapi Lodge']
        },
        'Peru': {
            terrain: 'Mountain',
            regions: ['Cusco', 'Lima', 'Sacred Valley', 'Machu Picchu'],
            names: ['Belmond Sanctuary Lodge', 'Tambo del Inka', 'Inkaterra Machu Picchu', 'Palacio Nazarenas', 'Hotel B', 'Monasterio', 'JW Marriott El Convento', 'Sol y Luna', 'Explora Valle Sagrado', 'Titilaka', 'Country Club Lima Hotel', 'Aranwa Cusco', 'Belmond Las Casitas', 'Casa Andina Premium', 'Sumaq Machu Picchu', 'Swissotel Lima', 'Westin Lima', 'Paracas, A Luxury Collection Resort', 'Hotel Paracas', 'Libertador Lake Titicaca']
        },
        'United Kingdom': {
            terrain: 'City',
            regions: ['London', 'Edinburgh', 'Bath', 'Cotswolds', 'Cornwall'],
            names: ['The Ritz London', 'The Savoy', 'Claridge\'s', 'The Gleneagles Hotel', 'Chewton Glen', 'Le Manoir aux Quat\'Saisons', 'The Balmoral', 'Mandarin Oriental Hyde Park', 'The Connaught', 'The Langham', 'Shangri-La The Shard', 'The Goring', 'Lucknam Park', 'Coworth Park', 'Heckfield Place', 'Beaverbrook', 'Cliveden House', 'Grantley Hall', 'The Dorchester', 'Rosewood London']
        },
        'France': {
            terrain: 'Mixed',
            regions: ['Paris', 'French Riviera', 'Provence', 'Courchevel', 'Bordeaux'],
            names: ['Hôtel Ritz Paris', 'Hotel du Cap-Eden-Roc', 'Le Bristol', 'Four Seasons George V', 'Cheval Blanc Courchevel', 'Hôtel de Crillon', 'Grand-Hôtel du Cap-Ferrat', 'Château de la Chèvre d\'Or', 'Shangri-La Paris', 'Meurice', 'Plaza Athénée', 'Hotel Martinez', 'Carlton Cannes', 'InterContinental Marseille', 'Terre Blanche', 'Les Sources de Caudalie', 'Lily of the Valley', 'Royal Champagne', 'Byblos Saint-Tropez', 'La Réserve Ramatuelle']
        },
        'Spain': {
            terrain: 'Mixed',
            regions: ['Barcelona', 'Madrid', 'Ibiza', 'Mallorca', 'Marbella', 'Canary Islands'],
            names: ['Marbella Club', 'Mandarin Oriental Barcelona', 'Finca Cortesin', 'Abama Resort', 'La Residencia', 'Hotel Arts Barcelona', 'Four Seasons Madrid', 'Six Senses Ibiza', 'Nobu Hotel Ibiza', 'Bahía del Duque', 'Puente Romano', 'Cap Rocat', 'Castell Son Claret', 'Hotel Maria Cristina', 'W Barcelona', 'The Alfonso XIII', 'Mercer Hotel', 'Cotton House Hotel', 'Gran Hotel Miramar', 'Seaside Grand Hotel Residencia']
        },
        'Italy': {
            terrain: 'Mixed',
            regions: ['Rome', 'Venice', 'Amalfi Coast', 'Tuscany', 'Lake Como', 'Milan'],
            names: ['Grand Hotel Tremezzo', 'Le Sirenuse', 'Hotel Cipriani', 'Villa d\'Este', 'Four Seasons Florence', 'Il San Pietro di Positano', 'Hotel Danieli', 'Gritti Palace', 'Belmond Hotel Caruso', 'Villa Feltrinelli', 'Rosewood Castiglion del Bosco', 'St. Regis Rome', 'Hassler Roma', 'Bulgari Hotel Milano', 'Mandarin Oriental Lake Como', 'Aman Venice', 'Hotel Santa Caterina', 'Borgo Egnazia', 'Masseria San Domenico', 'Grand Hotel Timeo']
        },
        'Germany': {
            terrain: 'City',
            regions: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Baden-Baden'],
            names: ['Hotel Adlon Kempinski', 'Bayerischer Hof', 'Brenners Park-Hotel', 'Schloss Elmau', 'Fairmont Hotel Vier Jahreszeiten', 'Mandarin Oriental Munich', 'The Charles Hotel', 'Rocco Forte Hotel de Rome', 'Soho House Berlin', 'Breidenbacher Hof', 'Waldorf Astoria Berlin', 'Grand Hotel Heiligendamm', 'Althoff Seehotel Überfahrt', 'Colombi Hotel', 'Hotel Traube Tonbach', 'Schlosshotel Kronberg', 'Excelsior Hotel Ernst', 'Jumeirah Frankfurt', 'Roomers Baden-Baden', 'Severin*s Resort & Spa']
        },
        'Switzerland': {
            terrain: 'Mountain',
            regions: ['St. Moritz', 'Zermatt', 'Gstaad', 'Zurich', 'Geneva'],
            names: ['Badrutt\'s Palace', 'Kulm Hotel', 'The Dolder Grand', 'Beau-Rivage Palace', 'Gstaad Palace', 'Le Grand Bellevue', 'Riffelalp Resort', 'The Chedi Andermatt', 'Four Seasons des Bergues', 'Victoria-Jungfrau', 'Grand Hotel Kronenhof', 'Bürgenstock Resort', 'Park Hotel Vitznau', '7132 Hotel', 'Suvretta House', 'Carlton Hotel St. Moritz', 'Mont Cervin Palace', 'Omnia', 'Alpina Gstaad', 'Mandarin Oriental Geneva']
        },
        'Greece': {
            terrain: 'Island',
            regions: ['Santorini', 'Mykonos', 'Crete', 'Athens', 'Rhodes'],
            names: ['Canaves Oia', 'Mystique', 'Katikies Hotel', 'Cavo Tagoo', 'Santa Marina', 'Blue Palace', 'Daios Cove', 'Grand Bretagne', 'Four Seasons Astir Palace', 'Bill & Coo', 'Grace Hotel', 'Vedema', 'Amanzoe', 'Costa Navarino', 'Elounda Beach Hotel', 'Myconian Ambassador', 'Andronis Luxury Suites', 'Sani Resort', 'Danai Beach Resort', 'Eagles Palace']
        },
        'Portugal': {
            terrain: 'Mixed',
            regions: ['Algarve', 'Lisbon', 'Porto', 'Madeira', 'Douro Valley'],
            names: ['Six Senses Douro Valley', 'Vila Vita Parc', 'Belmond Reid\'s Palace', 'Four Seasons Ritz Lisbon', 'The Yeatman', 'Bairro Alto Hotel', 'Conrad Algarve', 'Pine Cliffs Resort', 'Vila Joya', 'Sao Lourenco do Barrocal', 'Sublime Comporta', 'Palacio Estoril', 'Tivoli Carvoeiro', 'Savoy Palace', 'Pestana Palace', 'Vidago Palace', 'L\'AND Vineyards', 'Areias do Seixo', 'Octant Douro', 'Maison Albar']
        },
        'United Arab Emirates': {
            terrain: 'Desert',
            regions: ['Dubai', 'Abu Dhabi', 'Ras Al Khaimah'],
            names: ['Burj Al Arab', 'Atlantis The Palm', 'Emirates Palace', 'One&Only The Palm', 'Al Maha Desert Resort', 'Qasr Al Sarab', 'Armani Hotel Dubai', 'Bulgari Resort Dubai', 'Jumeirah Al Naseem', 'Four Seasons Jumeirah', 'Ritz-Carlton Grand Canal', 'Zaya Nurai Island', 'Waldorf Astoria Ras Al Khaimah', 'Bab Al Shams', 'Oberoi Beach Resort', 'St. Regis Saadiyat Island', 'Address Downtown', 'Palace Downtown', 'W Dubai The Palm', 'Mandarin Oriental Jumeira']
        },
        'Turkey': {
            terrain: 'Mixed',
            regions: ['Istanbul', 'Bodrum', 'Cappadocia', 'Antalya'],
            names: ['Ciragan Palace Kempinski', 'Four Seasons Bosphorus', 'Mandarin Oriental Bodrum', 'Museum Hotel Cappadocia', 'Caresse Resort', 'Macakizi', 'D-Maris Bay', 'Rixos Premium Belek', 'Maxx Royal Kemer', 'Argos in Cappadocia', 'Six Senses Kaplankaya', 'Soho House Istanbul', 'Pera Palace', 'Raffles Istanbul', 'Titanic Mardan Palace', 'Regnum Carya', 'Gloria Serenity Resort', 'Kempinski Barbaros Bay', 'Susona Bodrum', 'The Bodrum EDITION']
        },
        'Egypt': {
            terrain: 'Desert',
            regions: ['Cairo', 'Sharm El Sheikh', 'Hurghada', 'Aswan', 'Luxor'],
            names: ['Four Seasons Nile Plaza', 'Marriott Mena House', 'Sofitel Legend Old Cataract', 'The Oberoi Sahl Hasheesh', 'Rixos Sharm El Sheikh', 'Kempinski Soma Bay', 'Al Moudira Hotel', 'Hilton Luxor Resort', 'Four Seasons Sharm El Sheikh', 'Steigenberger Al Dau', 'Baron Palace', 'Jaz Casa Del Mar', 'Premier Le Reve', 'InterContinental Citystars', 'Fairmont Nile City', 'St. Regis Cairo', 'Lazib Inn', 'Adrère Amellal', 'Sunrise Arabian Beach', 'Cleopatra Luxury Resort']
        },
        'Morocco': {
            terrain: 'Desert',
            regions: ['Marrakech', 'Casablanca', 'Fes', 'Atlas Mountains'],
            names: ['Royal Mansour', 'La Mamounia', 'Mandarin Oriental Marrakech', 'Amanjena', 'Kasbah Tamadot', 'Mazagan Beach Resort', 'Four Seasons Marrakech', 'Selman Marrakech', 'Banyan Tree Tamouda Bay', 'Dar Ahlam', 'L\'Heure Bleue Palais', 'Riad Fes', 'Palais Namaskar', 'Fairmont Royal Palm', 'Sofitel Tamuda Bay', 'Vichy Célestins', 'Sahrai Hotel', 'Widiane Suite & Spa', 'Richard Branson\'s Kasbah', 'El Fenn']
        },
        'South Africa': {
            terrain: 'Mixed',
            regions: ['Cape Town', 'Kruger', 'Johannesburg', 'Garden Route'],
            names: ['The Silo Hotel', 'One&Only Cape Town', 'Belmond Mount Nelson', 'Ellerman House', 'Lion Sands Game Reserve', 'Singita Lebombo', 'Royal Malewane', 'Sabi Sabi Earth Lodge', 'Londolozi', 'MalaMala', 'The Oyster Box', 'Fancourt', 'Delaire Graff Estate', 'Babylonstoren', 'Cape Grace', 'The Saxon', 'Four Seasons Westcliff', 'Shamwari', 'Phinda', 'Tswalu']
        },
        'Kenya': {
            terrain: 'Desert',
            regions: ['Masai Mara', 'Nairobi', 'Mombasa', 'Diani Beach'],
            names: ['Giraffe Manor', 'Angama Mara', 'Mahali Mzuri', 'Cottar\'s 1920s Camp', 'Segera Retreat', 'Hemingways Nairobi', 'Fairmont Mount Kenya', 'Alfajiri Villas', 'Kinondo Kwetu', 'The Sands at Nomad', 'Saruni Samburu', 'Elsa\'s Kopje', 'Finch Hattons', 'Ol Donyo Lodge', 'Elewana Tortilis', 'Governors\' Camp', 'Sala\'s Camp', 'Sanctuary Olonana', 'Fairmont Mara Safari Club', 'andBeyond Bateleur']
        },
        'Tanzania': {
            terrain: 'Mixed',
            regions: ['Serengeti', 'Zanzibar', 'Ngorongoro'],
            names: ['Four Seasons Safari Lodge', 'Singita Sasakwa', 'andBeyond Mnemba Island', 'Baraza Resort', 'The Residence Zanzibar', 'Ngorongoro Crater Lodge', 'Serengeti Migration Camp', 'Kilindi Zanzibar', 'Essque Zalu', 'Park Hyatt Zanzibar', 'Elewana The Manor', 'Chem Chem', 'Grumeti Serengeti', 'Jabali Ridge', 'Thanda Island', 'Tulia Zanzibar', 'Zuri Zanzibar', 'White Sand Luxury Villas', 'Melia Serengeti', 'Lake Manyara Tree Lodge']
        },
        'India': {
            terrain: 'Mixed',
            regions: ['Rajasthan', 'Goa', 'Kerala', 'Mumbai', 'Himalayas'],
            names: ['Taj Lake Palace', 'Umaid Bhawan Palace', 'Rambagh Palace', 'The Oberoi Udaivilas', 'Amanbagh', 'The Leela Goa', 'Taj Exotica Goa', 'Kumarakom Lake Resort', 'Ananda in the Himalayas', 'Wildflower Hall', 'The Oberoi Amarvilas', 'Taj Mahal Palace', 'ITC Grand Bharat', 'Suján Jawai', 'Six Senses Fort Barwara', 'Evolve Back Coorg', 'Spice Village', 'The Khyber Gulmarg', 'RAAS Jodhpur', 'Falaknuma Palace']
        },
        'Maldives': {
            terrain: 'Island',
            regions: ['Malé Atoll', 'Baa Atoll', 'Noonu Atoll', 'Dhaalu Atoll'],
            names: ['Soneva Jani', 'One&Only Reethi Rah', 'Cheval Blanc Randheli', 'Velaa Private Island', 'The St. Regis Vommuli', 'Four Seasons Landaa Giraavaru', 'Gili Lankanfushi', 'Joali Maldives', 'Waldorf Astoria Ithaafushi', 'Conrad Rangali Island', 'Six Senses Laamu', 'Anantara Kihavah', 'W Maldives', 'Ritz-Carlton Fari Islands', 'Patina Maldives', 'COMO Maalifushi', 'Huvafen Fushi', 'Baros Maldives', 'Soneva Fushi', 'Milaidhoo']
        },
        'Thailand': {
            terrain: 'Mixed',
            regions: ['Phuket', 'Bangkok', 'Koh Samui', 'Chiang Mai', 'Krabi'],
            names: ['Amanpuri', 'Six Senses Yao Noi', 'Mandarin Oriental Bangkok', 'Four Seasons Chiang Mai', 'Soneva Kiri', 'Trisara', 'Rayavadee', 'Pimalai Resort', 'Banyan Tree Phuket', 'The Siam', 'Rosewood Phuket', 'Four Seasons Koh Samui', 'Vana Belle', 'Keemala', 'Sri Panwa', 'Santiburi', '137 Pillars House', 'Anantara Golden Triangle', 'Chiva-Som', 'Phulay Bay']
        },
        'Vietnam': {
            terrain: 'Mixed',
            regions: ['Da Nang', 'Hoi An', 'Phu Quoc', 'Nha Trang', 'Hanoi'],
            names: ['InterContinental Danang', 'Four Seasons The Nam Hai', 'Six Senses Con Dao', 'Amanoi', 'JW Marriott Phu Quoc', 'Banyan Tree Lang Co', 'Metropole Hanoi', 'The Reverie Saigon', 'Six Senses Ninh Van Bay', 'Anantara Hoi An', 'Fusion Maia', 'Mia Resort', 'Salinda Resort', 'Regent Phu Quoc', 'TIA Wellness Resort', 'Legacy Yen Tu', 'Azerai La Residence', 'Topas Ecolodge', 'Zannier Hotels Bai San Ho', 'Alma Resort']
        },
        'Indonesia': {
            terrain: 'Island',
            regions: ['Bali', 'Ubud', 'Jakarta', 'Lombok', 'Sumba'],
            names: ['Amandari', 'Four Seasons Sayan', 'Mandapa Ritz-Carlton', 'Bulgari Resort Bali', 'Ayana Resort', 'The Mulia', 'St. Regis Bali', 'Nihi Sumba', 'Amanjiwo', 'Six Senses Uluwatu', 'Como Shambhala', 'Viceroy Bali', 'Alila Villas Uluwatu', 'Cella Bella', 'Capella Ubud', 'The Oberoi Lombok', 'The Legian', 'Raffles Bali', 'Hoshinoya Bali', 'Soori Bali']
        },
        'Malaysia': {
            terrain: 'Mixed',
            regions: ['Langkawi', 'Kuala Lumpur', 'Penang', 'Borneo'],
            names: ['The Datai Langkawi', 'Four Seasons Langkawi', 'St. Regis Langkawi', 'Mandarin Oriental KL', 'The Ritz-Carlton KL', 'Pangkor Laut Resort', 'Shangri-La Rasa Sayang', 'Eastern & Oriental', 'Gaya Island Resort', 'Banjaran Hotsprings', 'One&Only Desaru Coast', 'Tanjong Jara', 'Majestic Hotel', 'Ruma Hotel', 'Bunga Raya Resort', 'JapaMala Resort', 'Hard Rock Penang', 'Sunway Resort', 'Westin Langkawi', 'The Danna']
        },
        'Singapore': {
            terrain: 'City',
            regions: ['Marina Bay', 'Sentosa', 'Orchard'],
            names: ['Marina Bay Sands', 'Raffles Singapore', 'Capella Singapore', 'The Fullerton Bay', 'Mandarin Oriental Singapore', 'Shangri-La Singapore', 'The Ritz-Carlton Millenia', 'St. Regis Singapore', 'W Singapore Sentosa', 'Sofitel Singapore Sentosa', 'Four Seasons Singapore', 'Andaz Singapore', 'The Capitol Kempinski', 'The Barracks Hotel', 'Equarius Hotel', 'Fullerton Hotel', 'Pan Pacific', 'Parkroyal Pickering', 'The Warehouse Hotel', 'Fairmont Singapore']
        },
        'Japan': {
            terrain: 'Mixed',
            regions: ['Tokyo', 'Kyoto', 'Osaka', 'Hokkaido', 'Okinawa'],
            names: ['Aman Tokyo', 'Hoshinoya Tokyo', 'Ritz-Carlton Kyoto', 'Four Seasons Kyoto', 'Park Hyatt Tokyo', 'Andaz Tokyo', 'Mandarin Oriental Tokyo', 'The Peninsula Tokyo', 'St. Regis Osaka', 'InterContinental Osaka', 'Hoshinoya Karuizawa', 'Zaborin', 'Park Hyatt Niseko', 'Amanemu', 'Halekulani Okinawa', 'Hoshinoya Taketomi', 'Gora Kadan', 'Benesse House', 'Ritz-Carlton Nikko', 'Conrad Tokyo']
        },
        'South Korea': {
            terrain: 'Mixed',
            regions: ['Seoul', 'Busan', 'Jeju Island', 'Incheon'],
            names: ['Signiel Seoul', 'Four Seasons Seoul', 'The Shilla Seoul', 'Park Hyatt Seoul', 'Banyan Tree Club & Spa', 'Paradise City', 'Grand Hyatt Seoul', 'Vista Walkerhill', 'Park Hyatt Busan', 'Ananti Hilton Busan', 'Lotte Hotel Jeju', 'The Shilla Jeju', 'Jeju Shinhwa World', 'Parnas Hotel Jeju', 'Hidden Cliff Hotel', 'Seamarq Hotel', 'Nest Hotel', 'Conrad Seoul', 'Josun Palace', 'Mondrian Seoul']
        },
        'China': {
            terrain: 'Mixed',
            regions: ['Beijing', 'Shanghai', 'Hong Kong', 'Sanya', 'Hangzhou'],
            names: ['The Peninsula Hong Kong', 'Mandarin Oriental Hong Kong', 'Rosewood Hong Kong', 'The Upper House', 'Aman Summer Palace', 'Bulgari Hotel Beijing', 'The Peninsula Shanghai', 'Waldorf Astoria Shanghai', 'Amanyangyun', 'Capella Sanya', 'Rosewood Sanya', 'The Sanya EDITION', 'Four Seasons Hangzhou', 'Banyan Tree Ringha', 'Amanfayun', 'St. Regis Lhasa', 'Songtsam Lodges', 'Alila Wuzhen', 'W Shanghai', 'Ritz-Carlton Pudong']
        },
        'Australia': {
            terrain: 'Mixed',
            regions: ['Sydney', 'Melbourne', 'Gold Coast', 'Great Barrier Reef', 'Tasmania'],
            names: ['Park Hyatt Sydney', 'Qualia Hamilton Island', 'Southern Ocean Lodge', 'Emirates One&Only Wolgan Valley', 'Saffire Freycinet', 'Longitude 131', 'Capella Sydney', 'Crown Towers Melbourne', 'The Langham Melbourne', 'Lizard Island Resort', 'Hayman Island InterContinental', 'Silky Oaks Lodge', 'El Questro Homestead', 'Bamurru Plains', 'Sal Salis', 'Elements of Byron', 'Palazzo Versace', 'Sheraton Grand Mirage', 'Halcyon House', 'COMO The Treasury']
        },
        'New Zealand': {
            terrain: 'Mountain',
            regions: ['Queenstown', 'Auckland', 'Rotorua', 'Taupo'],
            names: ['Huka Lodge', 'Matakauri Lodge', 'The Farm at Cape Kidnappers', 'Kauri Cliffs', 'Blanket Bay', 'Eichardt\'s Private Hotel', 'The Lindis', 'Sofitel Queenstown', 'Park Hyatt Auckland', 'Cordis Auckland', 'Helena Bay Lodge', 'Solitaire Lodge', 'Wharekauhau', 'Split Apple Retreat', 'Annandale', 'Minaret Station', 'Te Waonui Forest Retreat', 'Azur Lodge', 'Hulbert House', 'Delamore Lodge']
        },
        'Fiji': {
            terrain: 'Island',
            regions: ['Mamanuca', 'Vanua Levu', 'Viti Levu', 'Yasawa'],
            names: ['Laucala Island', 'Kokomo Private Island', 'Six Senses Fiji', 'Likuliku Lagoon Resort', 'Tokoriki Island Resort', 'Nanuku Auberge Resort', 'Jean-Michel Cousteau Resort', 'Vomo Island Resort', 'Royal Davui', 'Yasawa Island Resort', 'InterContinental Fiji', 'Sheraton Fiji', 'Shangri-La Yanuca', 'Fiji Marriott Momi Bay', 'Sofitel Fiji', 'Outrigger Fiji', 'Turtle Island', 'Qamea Resort', 'Matangi Private Island', 'Savasi Island']
        },
        'Seychelles': {
            terrain: 'Island',
            regions: ['Mahe', 'Praslin', 'La Digue'],
            names: ['North Island', 'Six Senses Zil Pasyon', 'Four Seasons Desroches', 'Fregate Island Private', 'Anantara Maia', 'Raffles Seychelles', 'Constance Lemuria', 'Four Seasons Seychelles', 'Kempinski Seychelles', 'Hilton Northolme', 'Story Seychelles', 'Constance Ephelia', 'Le Domaine de L\'Orangeraie', 'Denis Private Island', 'Hilton Labriz', 'Savoy Seychelles', 'Banyan Tree Seychelles', 'Paradise Sun', 'Coco de Mer', 'Fisherman\'s Cove']
        },
        'Mauritius': {
            terrain: 'Island',
            regions: ['Le Morne', 'Belle Mare', 'Grand Baie'],
            names: ['One&Only Le Saint Géran', 'Royal Palm Beachcomber', 'The Oberoi Mauritius', 'Four Seasons at Anahita', 'Constance Prince Maurice', 'Shangri-La Le Touessrok', 'LUX* Grand Baie', 'St. Regis Mauritius', 'Heritage Le Telfair', 'Trou aux Biches', 'Paradis Beachcomber', 'Constance Belle Mare Plage', 'Sugar Beach', 'The Westin Turtle Bay', 'Maradiva Villas', 'Anahita Golf & Spa', 'Long Beach Mauritius', 'Dinarobin', 'Salt of Palmar', 'Shanti Maurice']
        },
        'Iceland': {
            terrain: 'Mountain',
            regions: ['Reykjavik', 'Blue Lagoon', 'Golden Circle'],
            names: ['The Retreat at Blue Lagoon', 'Deplar Farm', 'Ion Adventure Hotel', 'Hotel Rangá', 'The Reykjavik EDITION', 'Sand Hotel', 'Tower Suites', 'Hotel Borg', 'Canopy by Hilton', 'Silica Hotel', 'Hotel Husafell', 'Fosshotel Glacier Lagoon', 'Umi Hotel', 'Black Beach Suites', 'Magma Hotel', 'Siglo Hotel', 'Kria Hotel', 'Diamond Suites', 'Skalakot Manor']
        },
        'Norway': {
            terrain: 'Mountain',
            regions: ['Oslo', 'Bergen', 'Fjords', 'Lofoten'],
            names: ['The Thief', 'Hotel Continental', 'Grand Hotel Oslo', 'Amerikalinjen', 'Britannia Hotel', 'Storfjord Hotel', 'Union Øye', 'Juvet Landscape Hotel', 'Solstrand Hotel', 'Opus XVI', 'Hotel Brosundet', 'Manshausen', 'Sorrisniva Igloo Hotel', 'Holmen Lofoten', 'Nusfjord Arctic Resort', 'Thon Hotel Lofoten', 'Clarion The Hub', 'Lily Country Club', 'Farris Bad', 'Walaker Hotel']
        }
    };

    private terrainImages: Record<string, string[]> = {
        'Beach': [
            'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b271?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520483602335-3b2886923368?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop'
        ],
        'Mountain': [
            'https://images.unsplash.com/photo-1504280390367-361c6d9e6342?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548678967-f1a71e35d1f3?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519681393798-2f77f80034a2?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=800&auto=format&fit=crop'
        ],
        'Forest': [
            'https://images.unsplash.com/photo-1504280390367-361c6d9e6342?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542259659-4ab28f6c45b4?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop'
        ],
        'Desert': [
            'https://images.unsplash.com/photo-1548560781-a7a07d9d33db?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1669055273347-4952c42ab841?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1526324838384-8848c08198f3?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=800&auto=format&fit=crop'
        ],
        'City': [
            'https://images.unsplash.com/photo-1518684079858-191c49182759?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1481277542470-60561ff95773?q=80&w=800&auto=format&fit=crop'
        ],
        'Island': [
            'https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544526226-d4502e10df35?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1540206395-688085723adb?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1505881402582-c5bc11054f91?q=80&w=800&auto=format&fit=crop'
        ],
        'Mixed': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800&auto=format&fit=crop'
        ]
    };

    visibleResorts: Resort[] = [];
    itemsToShow: number = 12;
    featuredResort: Resort | null = null;

    ngOnInit() {
        this.countries = Object.keys(this.realResortData).sort();
        this.generateResorts();

        // Pick a random high-rated resort as featured
        const highRated = this.resorts.filter(r => r.rating >= 4.8);
        this.featuredResort = highRated[Math.floor(Math.random() * highRated.length)];

        this.filterResorts();
    }

    generateResorts() {
        const allGeneratedResorts: Resort[] = [];

        this.countries.forEach(country => {
            const data = this.realResortData[country];
            const realNames = data.names;
            const baseTerrain = data.terrain;

            realNames.forEach(name => {
                // Determine terrain with better logic
                let terrain = baseTerrain;
                if (terrain === 'Mixed') {
                    if (name.includes('Beach') || name.includes('Sea') || name.includes('Ocean') || name.includes('Cove') || name.includes('Bay') || name.includes('Coast')) terrain = 'Beach';
                    else if (name.includes('Lodge') || name.includes('Mountain') || name.includes('Alp') || name.includes('Ski') || name.includes('Valley')) terrain = 'Mountain';
                    else if (name.includes('City') || name.includes('Plaza') || name.includes('Tower') || name.includes('Metropole') || name.includes('Urban')) terrain = 'City';
                    else if (name.includes('Island') || name.includes('Isle')) terrain = 'Island';
                    else if (name.includes('Desert') || name.includes('Sand') || name.includes('Dune')) terrain = 'Desert';
                    else if (name.includes('Forest') || name.includes('Tree') || name.includes('Jungle') || name.includes('Wild')) terrain = 'Forest';
                    else {
                        // Infer from country known geography if vague name
                        if (country === 'Maldives' || country === 'Fiji' || country === 'Seychelles' || country === 'Mauritius') terrain = 'Island';
                        else if (country === 'Switzerland' || country === 'Canada' || country === 'Norway') terrain = 'Mountain';
                        else if (country === 'United Arab Emirates' || country === 'Egypt') terrain = 'Desert';
                        else terrain = 'City'; // Most others are likely urban/mixed
                    }
                }

                // --- IMAGE SELECTION LOGIC ---
                let image = '';

                // 1. Precise Location Match (Check if name or country matches specific keys)
                if (this.locationImageIds[country]) {
                    image = `https://images.unsplash.com/photo-${this.locationImageIds[country]}?q=80&w=800&auto=format&fit=crop`;
                } else {
                    // Check Region Overrides
                    for (const [key, id] of Object.entries(this.locationImageIds)) {
                        if (name.includes(key) || (data.regions && data.regions.includes(key) && country === key)) {
                            image = `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`;
                            break;
                        }
                        if (data.regions && data.regions.includes(key) && name.includes(key)) {
                            image = `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`;
                            break;
                        }
                    }
                }

                // 2. Fallback to ROTATED Real Images (No External Generators)
                if (!image) {
                    let images = this.terrainImages[terrain];
                    if (!images || images.length === 0) images = this.terrainImages['Mixed'];

                    // Use a deterministic selection to rotate through high-quality images
                    // Using name.length and first char charCode ensures distribution isn't sequential but is deterministic
                    const index = (name.charCodeAt(0) + name.length) % images.length;
                    image = images[index];
                }

                allGeneratedResorts.push({
                    id: Math.random().toString(36).substr(2, 9),
                    name: name,
                    country: country,
                    terrain: terrain,
                    price: Math.floor(Math.random() * 800) + 250,
                    rating: Number((Math.random() * (5.0 - 4.2) + 4.2).toFixed(1)),
                    image: image
                });
            });
        });

        // Group by country to ensure at least one per country
        const countryGroups: Record<string, Resort[]> = {};
        allGeneratedResorts.forEach(r => {
            if (!countryGroups[r.country]) countryGroups[r.country] = [];
            countryGroups[r.country].push(r);
        });

        const selectedResorts: Resort[] = [];
        const remainingResorts: Resort[] = [];

        // 1. Pick one random resort from each country
        Object.keys(countryGroups).forEach(country => {
            const group = countryGroups[country];
            if (group.length > 0) {
                const randomIndex = Math.floor(Math.random() * group.length);
                selectedResorts.push(group[randomIndex]);
                // Add the rest to remaining pool
                group.forEach((r, index) => {
                    if (index !== randomIndex) remainingResorts.push(r);
                });
            }
        });

        // 2. Fill up to 100 with random picks from remaining
        const targetTotal = 100;
        const needed = targetTotal - selectedResorts.length;

        if (needed > 0 && remainingResorts.length > 0) {
            // Shuffle remaining
            for (let i = remainingResorts.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [remainingResorts[i], remainingResorts[j]] = [remainingResorts[j], remainingResorts[i]];
            }
            selectedResorts.push(...remainingResorts.slice(0, needed));
        }

        this.resorts = selectedResorts;
    }

    filterResorts() {
        const filtered = this.resorts.filter(resort => {
            const countryMatch = this.selectedCountry === 'All Countries' || resort.country === this.selectedCountry;
            const terrainMatch = this.selectedTerrain === 'All Terrains' || resort.terrain === this.selectedTerrain;
            // Don't show the featured resort in the grid duplicates
            const notFeatured = this.featuredResort ? resort.id !== this.featuredResort.id : true;
            return countryMatch && terrainMatch && notFeatured;
        });

        this.filteredResorts = filtered;

        // Reset pagination
        this.itemsToShow = 12;
        this.updateVisibleResorts();
    }

    updateVisibleResorts() {
        this.visibleResorts = this.filteredResorts.slice(0, this.itemsToShow);
    }

    loadMore() {
        this.itemsToShow += 12;
        this.updateVisibleResorts();
    }
}

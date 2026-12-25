"""
Quality overhaul overrides:
1. COMPLETE_OVERRIDES: replaces categories that previously pulled title-spoiling posters/covers,
   text wordmarks, or multiple animal breeds with clean, non-text visual subjects!
2. PRUNE_ANSWERS: removes near-synonyms, duplicate animal types, and mislabeled cards.
"""

COMPLETE_OVERRIDES = {
    # Games: ONLY non-text gameplay screenshots, characters, hardware & iconic props (ZERO box covers/posters!)
    "gry-na-konsole": {
        "allow_logos": False,
        "items": [
            ("Minecraft", "Minecraft", "Creeper (Minecraft)"),
            ("Tetris", "Tetromino", "Tetromino"),
            ("Pac-Man", "Pac-Man", "Pac-Man"),
            ("Super Mario", "Mario (postać)", "Mario", ["Super Mario Bros."]),
            ("Sonic", "Sonic the Hedgehog (postać)", "Sonic the Hedgehog (character)", ["Sonic the Hedgehog"]),
            ("Wiedźmin 3", "Geralt z Rivii", "Geralt of Rivia", ["Wiedźmin"]),
            ("The Legend of Zelda", "Link (The Legend of Zelda)", "Link (The Legend of Zelda)", ["Zelda"]),
            ("Tomb Raider", "Lara Croft", "Lara Croft"),
            ("Grand Theft Auto", "Grand Theft Auto V", "Grand Theft Auto: San Andreas", ["GTA"]),
            ("Cyberpunk 2077", "Keanu Reeves", "Johnny Silverhand"),
            ("God of War", "Kratos (God of War)", "Kratos (God of War)"),
            ("Assassin's Creed", "Ezio Auditore da Firenze", "Assassin's Creed"),
            ("Halo", "Master Chief", "Master Chief (Halo)"),
            ("Doom", "Doom (gra komputerowa 1993)", "Doom (1993 video game)"),
            ("Space Invaders", "Space Invaders", "Space Invaders"),
            ("Pong", "Pong", "Pong"),
            ("Donkey Kong", "Donkey Kong (postać)", "Donkey Kong (character)"),
            ("Pikachu / Pokémon", "Poké Ball", "Poké Ball", ["Pokemon"]),
            ("Kirby", "Kirby (postać)", "Kirby (character)"),
            ("Crash Bandicoot", "Crash Bandicoot (postać)", "Crash Bandicoot (character)"),
            ("Sub-Zero / Mortal Kombat", "Sub-Zero", "Scorpion (Mortal Kombat)", ["Mortal Kombat"]),
            ("Street Fighter", "Ryu (Street Fighter)", "Chun-Li"),
            ("Fallout", "Vault Boy", "Power armor (Fallout)"),
            ("Among Us", "Among Us", "Among Us"),
            ("Angry Birds", "Angry Birds", "Angry Birds"),
            ("Gran Turismo", "Nissan GT-R", "PlayStation", ["Wyścigi samochodowe"]),
            ("FIFA / EA FC", "Piłka nożna", "Association football", ["FIFA"]),
            ("Red Dead Redemption", "Kowboj", "Cowboy"),
        ],
    },
    # Movies: iconic scenes, props, actors in character, vehicles (ZERO posters with titles!)
    "filmy": {
        "allow_logos": False,
        "items": [
            ("Titanic", "RMS Titanic", "RMS Titanic"),
            ("Gwiezdne wojny", "Darth Vader", "Darth Vader", ["Star Wars"]),
            ("Powrót do przyszłości", "DeLorean DMC-12", "DeLorean time machine"),
            ("Władca Pierścieni", "Hobbiton", "One Ring"),
            ("Harry Potter", "Daniel Radcliffe", "Hogwarts Express"),
            ("Park Jurajski", "Tyranozaur", "Tyrannosaurus"),
            ("Piraci z Karaibów", "Jack Sparrow", "Jack Sparrow"),
            ("Matrix", "Keanu Reeves", "Matrix digital rain"),
            ("Gladiator", "Russell Crowe", "Colosseum"),
            ("Forrest Gump", "Tom Hanks", "Tom Hanks"),
            ("Ojciec chrzestny", "Marlon Brando", "Marlon Brando"),
            ("Kevin sam w domu", "Macaulay Culkin", "Macaulay Culkin"),
            ("Terminator", "Arnold Schwarzenegger", "Terminator (character)"),
            ("Indiana Jones", "Harrison Ford", "Indiana Jones"),
            ("Szczęki", "Żarłacz biały", "Great white shark"),
            ("Rocky", "Sylvester Stallone", "Rocky (statue)"),
            ("Pogromcy duchów", "Ectomobile", "Ectomobile", ["Ghostbusters"]),
            ("James Bond", "Daniel Craig", "Aston Martin DB5"),
            ("Joker", "Joaquin Phoenix", "Joker (character)"),
            ("Mroczny Rycerz / Batman", "Batmobil", "Batmobile", ["Batman"]),
            ("Barbie", "Margot Robbie", "Barbie"),
            ("Oppenheimer", "Robert Oppenheimer", "Trinity (nuclear test)"),
            ("E.T.", "E.T.", "Steven Spielberg"),
            ("Seksmisja", "Jerzy Stuhr", "Jerzy Stuhr"),
            ("Kiler", "Cezary Pazura", "Cezary Pazura"),
            ("Dzień świra", "Marek Kondrat", "Marek Kondrat"),
            ("Avatar", "James Cameron", "Avatar (2009 film)"),
            ("Diuna", "Timothée Chalamet", "Sand dune"),
        ],
    },
    # Animated movies: statues, plush, real-world icons, non-text character art (ZERO posters!)
    "filmy-animowane": {
        "allow_logos": False,
        "items": [
            ("Shrek", "Shrek (postać)", "Shrek (character)"),
            ("Król Lew", "Lew afrykański", "Lion"),
            ("Kraina lodu", "Bałwan śnieżny", "Elsa (Frozen)"),
            ("Toy Story", "Buzz Astral", "Buzz Lightyear"),
            ("Epoka lodowcowa", "Mamut włochaty", "Woolly mammoth"),
            ("Madagaskar", "Lemur katta", "Ring-tailed lemur"),
            ("Gdzie jest Nemo?", "Amfiprion plamisty", "Clownfish"),
            ("Auta", "Zygzak McQueen", "Lightning McQueen"),
            ("Ratatuj", "Szczur wędrowny", "Ratatouille"),
            ("Odlot", "Balon", "Balloon"),
            ("Kung Fu Panda", "Panda wielka", "Giant panda"),
            ("Minionki", "Minionki", "Minions (Despicable Me)"),
            ("Zwierzogród", "Lis rudy", "Red fox"),
            ("Jak wytresować smoka", "Smok", "Dragon"),
            ("Mój sąsiad Totoro", "Totoro", "My Neighbor Totoro"),
            ("Vaiana", "Kanu", "Outrigger canoe"),
            ("Coco", "Gitara klasyczna", "Día de los Muertos"),
            ("Pinokio", "Pinokio", "Pinocchio"),
            ("Dumbo", "Słoń indyjski", "Asian elephant"),
            ("Bambi", "Sarna europejska", "Fawn"),
            ("101 dalmatyńczyków", "Dalmatyńczyk", "Dalmatian dog"),
            ("Zakochany kundel", "Cocker spaniel angielski", "Spaghetti and meatballs"),
            ("Piękna i Bestia", "Róża", "Rose"),
            ("Mała Syrenka", "Pomnik Małej Syrenki w Kopenhadze", "The Little Mermaid (statue)"),
            ("Wall-E", "Robot", "WALL-E"),
        ],
    },
    # Kids TV series: monuments, statues, figurines, non-text characters (ZERO title logos!)
    "seriale-dla-dzieci": {
        "allow_logos": False,
        "items": [
            ("Bolek i Lolek", "Pomnik Bolka i Lolka w Bielsku-Białej", "Bolek and Lolek"),
            ("Reksio", "Pomnik Reksia w Bielsku-Białej", "Reksio"),
            ("Miś Uszatek", "Pomnik Misia Uszatka w Łodzi", "Miś Uszatek"),
            ("Smerfy", "Smerfy", "The Smurfs"),
            ("Krecik", "Krecik", "Mole (Zdeněk Miler character)"),
            ("Muminki", "Muminki", "Moomins"),
            ("Pszczółka Maja", "Pszczoła miodna", "Maya the Bee"),
            ("Świnka Peppa", "Świnia domowa", "Peppa Pig"),
            ("Psi Patrol", "Owczarek niemiecki", "PAW Patrol"),
            ("SpongeBob Kanciastoporty", "SpongeBob Kanciastoporty (postać)", "SpongeBob SquarePants (character)", ["SpongeBob"]),
            ("Scooby-Doo", "Dog niemiecki", "Scooby-Doo (character)"),
            ("Tom i Jerry", "Kot domowy", "Tom Cat"),
            ("Masza i Niedźwiedź", "Niedźwiedź brunatny", "Brown bear"),
            ("Tomek i Przyjaciele", "Parowóz", "Thomas the Tank Engine"),
            ("Strażak Sam", "Strażak", "Firefighter"),
            ("Bob Budowniczy", "Koparka", "Excavator"),
            ("Flintstonowie", "Fred Flintstone", "Fred Flintstone"),
            ("Ulica Sezamkowa", "Elmo", "Big Bird"),
            ("Kermit / Muppety", "Kermit Żaba", "Kermit the Frog"),
            ("Teletubisie", "Teletubisie", "Teletubbies"),
            ("Sąsiedzi (Pat i Mat)", "Sąsiedzi (serial animowany)", "Pat & Mat"),
            ("Królik Bugs", "Królik Bugs", "Bugs Bunny"),
            ("Kaczor Daffy", "Kaczor Daffy", "Daffy Duck"),
            ("Różowa Pantera", "Różowa Pantera", "Pink Panther (character)"),
            ("Wojownicze Żółwie Ninja", "Żółw", "Teenage Mutant Ninja Turtles"),
        ],
    },
    # Board & card games: actual game boards, pieces & cards on table (ZERO box covers with names!)
    "gry-planszowe-karciane": {
        "allow_logos": False,
        "items": [
            ("Szachy", "Szachy", "Chess"),
            ("Warcaby", "Warcaby", "Checkers"),
            ("Scrabble", "Scrabble", "Scrabble"),
            ("Monopoly", "Monopoly", "Monopoly (game)"),
            ("Chińczyk", "Chińczyk (gra planszowa)", "Ludo"),
            ("Catan", "Osadnicy z Catanu", "Catan", ["Osadnicy z Catanu"]),
            ("Carcassonne", "Carcassonne (gra planszowa)", "Carcassonne (board game)"),
            ("Jenga", "Jenga", "Jenga"),
            ("Uno", "Uno (gra karciana)", "Uno (card game)"),
            ("Rummikub", "Rummikub", "Rummikub"),
            ("Domino", "Domino", "Dominoes"),
            ("Poker", "Poker", "Poker"),
            ("Pasjans", "Pasjans", "Klondike (solitaire)"),
            ("Tryktrak", "Tryktrak", "Backgammon", ["Backgammon"]),
            ("Go", "Go", "Go (game)"),
            ("Mahjong", "Madżong", "Mahjong", ["Madżong"]),
            ("Ryzyko", "Ryzyko (gra planszowa)", "Risk (game)"),
            ("Twister", "Twister (gra)", "Twister (game)"),
            ("Bierki", "Bierki", "Mikado (game)"),
            ("Młynek", "Młynek (gra)", "Nine men's morris"),
            ("Blackjack", "Blackjack", "Blackjack"),
            ("Brydż", "Brydż", "Contract bridge"),
            ("Wsiąść do Pociągu", "Wsiąść do pociągu (gra planszowa)", "Ticket to Ride (board game)"),
            ("Azul", "Azul (gra planszowa)", "Azul (board game)"),
            ("Statki (Okręty)", "Okręty (gra)", "Battleship (game)"),
            ("Kółko i krzyżyk", "Kółko i krzyżyk", "Tic-tac-toe"),
        ],
    },
    # Magazines & newspapers: real magazine covers + automatic masthead censor bar (? ? ?) during playing!
    "gazety-i-czasopisma": {
        "allow_logos": True,
        "maskTop": True,
        "only_covers": True,
        "items": [
            ("National Geographic", "National Geographic", "National Geographic"),
            ("Time", "Time (tygodnik)", "Time (magazine)"),
            ("Forbes", "Forbes", "Forbes"),
            ("Vogue", "Vogue", "Vogue (magazine)"),
            ("Newsweek", "Newsweek", "Newsweek"),
            ("The New Yorker", "The New Yorker", "The New Yorker"),
            ("Rolling Stone", "Rolling Stone", "Rolling Stone"),
            ("Vanity Fair", "Vanity Fair", "Vanity Fair (magazine)"),
            ("Wired", "Wired (czasopismo)", "Wired (magazine)"),
            ("People", "People (czasopismo)", "People (magazine)"),
            ("Nature", "Nature", "Nature (journal)"),
            ("Scientific American", "Scientific American", "Scientific American"),
            ("The Times", "The Times", "The Times"),
            ("The New York Times", "The New York Times", "The New York Times"),
            ("The Guardian", "The Guardian", "The Guardian"),
            ("Der Spiegel", "Der Spiegel", "Der Spiegel"),
            ("Le Monde", "Le Monde", "Le Monde"),
            ("L'Équipe", "L’Équipe", "L'Équipe"),
            ("Rzeczpospolita", "Rzeczpospolita (dziennik)", "Rzeczpospolita (newspaper)"),
            ("Gazeta Wyborcza", "Gazeta Wyborcza", "Gazeta Wyborcza"),
            ("Polityka", "Polityka (tygodnik)", "Polityka"),
            ("Przekrój", "Przekrój (czasopismo)", "Przekrój"),
            ("Cosmopolitan", "Cosmopolitan (czasopismo)", "Cosmopolitan (magazine)"),
            ("Harper's Bazaar", "Harper’s Bazaar", "Harper's Bazaar"),
            ("The Wall Street Journal", "The Wall Street Journal", "The Wall Street Journal"),
        ],
    },
    # Pets: STRICTLY ONE animal per species/type (NO 5 cat breeds!)
    "zwierzeta-domowe": {
        "allow_logos": False,
        "items": [
            ("Pies", "Pies domowy", "Dog"),
            ("Kot", "Kot domowy", "Cat"),
            ("Chomik", "Chomiczek syryjski", "Golden hamster"),
            ("Świnka morska", "Kawia domowa", "Guinea pig", ["Kawia domowa"]),
            ("Królik", "Królik domowy", "Domestic rabbit"),
            ("Papuga", "Papużka falista", "Budgerigar", ["Papużka falista"]),
            ("Kanarek", "Kanarek", "Domestic canary"),
            ("Złota rybka", "Złota rybka", "Goldfish"),
            ("Bojownik", "Bojownik wspaniały", "Siamese fighting fish"),
            ("Szynszyla", "Szynszyla mała", "Chinchilla"),
            ("Szczur", "Szczur wędrowny", "Fancy rat"),
            ("Mysz", "Mysz domowa", "Fancy mouse"),
            ("Fretka", "Fretka domowa", "Ferret"),
            ("Żółw", "Żółw czerwonolicy", "Red-eared slider"),
            ("Gekon", "Gekon lamparci", "Leopard gecko"),
            ("Agama brodata", "Agama brodata", "Central bearded dragon"),
            ("Ptasznik", "Ptasznikowate", "Tarantula", ["Pająk"]),
            ("Patyczak", "Straszyki", "Phasmatodea"),
            ("Jeż pigmejski", "Jeż białobrzuchy", "Four-toed hedgehog"),
            ("Koszatniczka", "Koszatniczka pospolita", "Common degu"),
            ("Myszoskoczek", "Suwak mongolski", "Mongolian gerbil"),
            ("Krewetka akwariowa", "Neocaridina davidi", "Neocaridina davidi"),
            ("Ślimak afrykański", "Achatina", "Lissachatina fulica"),
            ("Wąż zbożowy", "Wąż zbożowy", "Corn snake"),
            ("Aksolotl", "Ambystoma meksykańska", "Axolotl"),
            ("Krab tęczowy", "Cardisoma armatum", "Cardisoma armatum"),
        ],
    },
    # Car brands: ONLY pure emblem symbols (no spelled-out names like Kia/Ford/Fiat/Mini!)
    "marki-samochodow": {
        "source": "simpleicon",
        "items": [
            ("BMW", "bmw", "1C69D4"),
            ("Audi", "audi", "FFFFFF"),
            ("Volkswagen", "volkswagen", "0099FF", ["VW"]),
            ("Toyota", "toyota", "EB0A1E"),
            ("Honda", "honda", "E40521"),
            ("Hyundai", "hyundai", "60A5FA"),
            ("Tesla", "tesla", "E31937"),
            ("Ferrari", "ferrari", "FF2800"),
            ("Porsche", "porsche", "FFFFFF"),
            ("Lamborghini", "lamborghini", "F59E0B"),
            ("Renault", "renault", "FFCC33"),
            ("Peugeot", "peugeot", "FFFFFF"),
            ("Citroën", "citroen", "FFFFFF", ["Citroen"]),
            ("Opel", "opel", "FACC15"),
            ("Škoda", "skoda", "4BA82E", ["Skoda"]),
            ("Volvo", "volvo", "FFFFFF"),
            ("Mazda", "mazda", "FFFFFF"),
            ("Mitsubishi", "mitsubishi", "E60012"),
            ("Subaru", "subaru", "3B82F6"),
            ("Suzuki", "suzuki", "E30613"),
            ("Chevrolet", "chevrolet", "F59E0B"),
            ("Nissan", "nissan", "FFFFFF"),
            ("Maserati", "maserati", "FFFFFF"),
            ("Bugatti", "bugatti", "EF4444"),
            ("SEAT", "seat", "FFFFFF"),
            ("Dacia", "dacia", "FFFFFF"),
            ("Chrysler", "chrysler", "FFFFFF"),
            ("Infiniti", "infiniti", "FFFFFF"),
            ("Acura", "acura", "FFFFFF"),
            ("Bentley", "bentley", "FFFFFF"),
            ("Rolls-Royce", "rollsroyce", "FFFFFF"),
            ("Aston Martin", "astonmartin", "FFFFFF"),
        ],
    },
    # Brands: ONLY pure icon symbols (no spelled-out text wordmarks!)
    "marki": {
        "source": "simpleicon",
        "items": [
            ("Apple", "apple", "FFFFFF"),
            ("Nike", "nike", "FFFFFF"),
            ("Adidas", "adidas", "FFFFFF"),
            ("Puma", "puma", "FFFFFF"),
            ("McDonald's", "mcdonalds", "FACC15", ["McDonalds"]),
            ("Starbucks", "starbucks", "00704A"),
            ("Burger King", "burgerking", "F59E0B"),
            ("PlayStation", "playstation", "3B82F6"),
            ("Mastercard", "mastercard", "F97316"),
            ("PayPal", "paypal", "38BDF8"),
            ("Airbnb", "airbnb", "FF5A5F"),
            ("Shell", "shell", "FACC15"),
            ("Red Bull", "redbull", "EF4444"),
            ("Jordan", "jordan", "FFFFFF", ["Air Jordan"]),
            ("Under Armour", "underarmour", "FFFFFF"),
            ("New Balance", "newbalance", "EF4444"),
            ("Beats", "beats", "EF4444"),
            ("HP", "hp", "38BDF8"),
            ("Intel", "intel", "38BDF8"),
            ("AMD", "amd", "FFFFFF"),
            ("Nvidia", "nvidia", "76B900"),
            ("Steam", "steam", "FFFFFF"),
            ("Lufthansa", "lufthansa", "FACC15"),
            ("Ryanair", "ryanair", "38BDF8"),
            ("Pringles", "pringles", "EF4444"),
            ("Target", "target", "EF4444"),
            ("Badoo", "badoo", "A855F7"),
            ("Patreon", "patreon", "FF424D"),
            ("Cloudflare", "cloudflare", "F38020"),
            ("Linux", "linux", "FACC15"),
            ("Android", "android", "3DDC84"),
            ("Bluetooth", "bluetooth", "3B82F6"),
        ],
    },
}

# Remove near-synonyms, mislabeled items, collages, and duplicate animal species per category
PRUNE_ANSWERS = {
    "na-kanapce": {
        "Pasta jajeczna",      # Mislabeled (showed plain egg) + we have Jajko na twardo
        "Serek śmietankowy",   # Too close to Twaróg
        "Ser kozi",            # Too many indistinguishable white cheeses
        "Ser feta",            # Too many white cheeses
        "Mozzarella",          # Too many white cheeses
        "Szynka parmeńska",    # Too close to Szynka
        "Ogórek kiszony",      # Keep one cucumber visually distinct
        "Rukola",              # Too close to Sałata/Szpinak
        "Szpinak baby",        # Too close to Sałata
    },
    "napoje": {
        "Flat white",          # Indistinguishable from Cappuccino
        "Latte macchiato",     # Too many coffees
        "Herbata zielona",     # Too close to Herbata
        "Herbata miętowa",     # Too close to Herbata
        "Mrożona herbata",     # Too close to Cola/Herbata
        "Sok jabłkowy",        # Too close to Sok pomarańczowy/piwo
        "Sok marchwiowy",      # Too close to Sok pomarańczowy
        "Sok grejpfrutowy",    # Too close to Sok pomidorowy
        "Szejk proteinowy",    # Duplicate of Milkshake
        "Tonic",               # Indistinguishable from Woda
        "Napój izotoniczny",   # Too generic
        "Kefir",               # Indistinguishable from Mleko
    },
    "zjawiska-naturalne-pogoda": {
        "Tęcza podwójna",      # Duplicate of Tęcza
        "Mżawka",              # Indistinguishable from Deszcz
        "Zachód słońca",       # Indistinguishable from Wschód słońca
        "Chmura cirrus",       # Too close to Chmura cumulus
        "Chmura cumulus",      # Keep Chmura cumulonimbus
    },
    "na-silowni": {
        "Steper",              # Duplicate of Step do aerobiku
        "Sztanga łamana",      # Duplicate of Sztanga
        "Zacisk do sztangi",   # Duplicate image of Barbell
        "Rękawiczki treningowe", # Too close to Rękawice bokserskie
        "Lustro ścienne",      # Ambiguous gym photos focus on people/dumbbells
    },
    "warzywa": {
        "Kapusta pekińska",    # Too close to Kapusta
        "Kapusta czerwona",    # Too close to Kapusta
        "Szalotka",            # Too close to Cebula
        "Pasternak",           # Indistinguishable from Pietruszka
        "Sałata lodowa",       # Too close to Kapusta
    },
    "owoce": {
        "Mandarynka",          # Too close to Pomarańcza
        "Pomelo",              # Too close to Grejpfrut
        "Nektarynka",          # Too close to Brzoskwinia
        "Morela",              # Too close to Brzoskwinia
        "Mirabelka",           # Too close to Śliwka
        "Wiśnia",              # Synonym of Czereśnia
        "Czarna porzeczka",    # Too close to Borówka/Jeżyna
    },
    "slodycze": {
        "Biała czekolada",     # Too close to Czekolada
        "Czekolada gorzka",    # Too close to Czekolada
        "Toffi",               # Too close to Krówki
        "Irlandzkie krówki / Fudge", # Too close to Krówki
        "Kremówka",            # Belongs in na-deser
    },
    "na-deser": {
        "Profiterolki",        # Duplicate of Ptysie
        "Tort bezowy",         # Duplicate of Beza Pavlova
        "W-Z (wuzetka)",       # Too close to Brownie / Tort czekoladowy
    },
    "meble": {
        "Narożnik",            # Duplicate of Sofa
        "Wersalka",            # Duplicate of Sofa
        "Leżanka",             # Too close to Sofa/Łóżko
        "Szezlong",            # Too close to Sofa
        "Bieliźniarka",        # Duplicate of Szafa
        "Fotel uszak",         # Duplicate of Fotel
    },
    "w-sypialni": {
        "Poszewka na poduszkę", # Duplicate of Poduszka
        "Narzuta na łóżko",    # Too close to Kołdra/Koc
        "Zegar elektroniczny", # Too close to Budzik
        "Książka na dobranoc", # Duplicate of Książka
        "Puf / Ławeczka przy łóżku",
    },
    "ze-szkla": {
        "Kieliszek do szampana", # Duplicate of Kieliszek
        "Kieliszek do wódki",    # Duplicate of Kieliszek
        "Salaterka szklana",
    },
    "z-tkaniny": {
        "Firanka",             # Duplicate of Zasłona
        "Ścierka kuchenna",    # Too close to Ręcznik
        "Bandaż elastyczny",   # Duplicate of Bandaż
        "Dywanik łazienkowy",  # Duplicate of Dywan
        "Krawat / Muszka",     # Duplicate of Krawat
    },
    "rzeczy-urodzinowe": {
        "Tort bezowy",         # Duplicate of Tort urodzinowy
        "Fontanna tortowa",    # Duplicate of Zimne ognie
        "Pudło na prezent",    # Duplicate of Prezent
        "Torebka prezentowa",  # Too close to Prezent
        "Nóż do tortu",        # Too generic
        "Słodki stół",         # Too cluttered
        "Hel do balonów",      # Redundant with Balony / industrial cylinders
        "Zaproszenie",         # Flyers/text-heavy images
        "Talerzyk papierowy",  # Commons lacked clean empty paper plate photo
    },
    "z-grilowaniem": {
        "Grill gazowy",        # Duplicate of Grill węglowy
        "Sos tzatziki",        # Indistinguishable white bowl from Sos czosnkowy
        "Ogórek małosolny",    # Too generic
        "Zapałki długie",
    },
    "w-salonie": {
        "Lampa stołowa",       # Duplicate of Lampa stojąca
        "Komoda RTV",          # Duplicate of Komoda
        "Zegar stojący",       # Duplicate of Zegar ścienny
        "Lustro dekoracyjne",
    },
    "z-papieru": {
        "Akt / Certyfikat",    # Too close to Dyplom
        "Słownik",             # Too close to Książka
    },
    # Single animal per species/type in animal categories:
    "gady-i-plazy": {
        "Żółw słoniowy",
        "Żółw skórzasty",
        "Żółw błotny",
        "Żaba trawna",
        "Żaba wodna",
        "Żaba byk",
        "Ropucha aga",
        "Aligator",            # Too close visually to Krokodyl
        "Kajman",              # Too close visually to Krokodyl
        "Anakonda",            # Too close visually to Pyton
    },
    "zwierzeta": {
        "Pantera czarna",      # Too close to Lampart
        "Bawół afrykański",
        "Gazela",
    },
    "ssaki": {
        "Foka pospolita",      # Keep Lew morski / Mors
        "Białucha arktyczna",  # Keep Wieloryb / Narwal
        "Mandryl",             # Keep Pawian
        "Pies dingo",
        "Alpaka",              # Too close visually to Lama
        "Jaguar",              # Too close visually to Pantera śnieżna
    },
    "zwierzeta-polski": {
        "Płomykówka",          # Keep Puchacz (one owl)
        "Daniel",              # Keep Jeleń & Sarna
        "Tchórz zwyczajny",    # Too close to Łasica/Kuna
    },
    "wydarzenia-historyczne": {
        "I wojna światowa",    # Was a multi-photo montage collage
        "II wojna światowa",   # Was a multi-photo montage collage
        "Zimna wojna",         # Was an infobox collage
        "Zamachy z 11 września", # Was a montage collage
        "Odkrycie Ameryki (Kolumb)", # Duplicate of Odkrycie Ameryki
    },
    "plyny": {
        "Sos tabasco",         # Pulled text logo instead of bottle
        "Krew",                # Too hard / ambiguous
        "Maślanka",            # Indistinguishable from Mleko
    },
    "w-ogrodzie": {
        "Krzew maliny",
        "Jabłoń",
    },
}

# Visually verified direct Wikimedia Commons URLs (exact API-returned thumb widths)
DIRECT_IMAGE_OVERRIDES = {
    ("plyny", "Mydło w płynie"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Refill_soap.jpg/500px-Refill_soap.jpg",
    ("plyny", "Woda"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Blue_glass_with_carbonated_water.jpg/960px-Blue_glass_with_carbonated_water.jpg",
    ("plyny", "Mleko"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Glass_of_milk_on_tablecloth.jpg/500px-Glass_of_milk_on_tablecloth.jpg",
    ("napoje", "Mleko"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Glass_of_milk_on_tablecloth.jpg/500px-Glass_of_milk_on_tablecloth.jpg",
    ("napoje", "Woda mineralna"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Evian_Bottle.jpg/960px-Evian_Bottle.jpg",
    ("plyny", "Cydr"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Somersby_Apple.jpg/330px-Somersby_Apple.jpg",
    ("plyny", "Sos sojowy"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Kikkoman_Soy_Sauce%2C_Front-view_jp-type_%2C.jpg/960px-Kikkoman_Soy_Sauce%2C_Front-view_jp-type_%2C.jpg",
    ("plyny", "Benzyna"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Britse_jerrycan_voor_benzine_etc_-_Vrijheidsmuseum_Groesbeek_2.1.140a.jpg/500px-Britse_jerrycan_voor_benzine_etc_-_Vrijheidsmuseum_Groesbeek_2.1.140a.jpg",
    ("rzeczy-urodzinowe", "Czapeczka urodzinowa"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Birthday_hat.jpg/500px-Birthday_hat.jpg",
    ("rzeczy-urodzinowe", "Kieliszek do szampana"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Champagne_flute_MET_DP299971.jpg/960px-Champagne_flute_MET_DP299971.jpg",
    ("rzeczy-urodzinowe", "Świeczki urodzinowe"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Birthday_candles.jpg/960px-Birthday_candles.jpg",
    ("rzeczy-urodzinowe", "Głośnik przenośny"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/JBL_Flip_4.jpg/960px-JBL_Flip_4.jpg",
    ("rzeczy-urodzinowe", "Girlanda"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/A_birthday_celebration_setup_with_a_charming_banner_saying_happy_birthday.jpg/960px-A_birthday_celebration_setup_with_a_charming_banner_saying_happy_birthday.jpg",
    ("rzeczy-urodzinowe", "Prezent"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Brown_gift_box_with_red_ribbon_and_bow.jpg/960px-Brown_gift_box_with_red_ribbon_and_bow.jpg",
    ("rzeczy-urodzinowe", "Serwetka papierowa"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Napkins_-_isolated.png/960px-Napkins_-_isolated.png",
    ("z-papieru", "Serwetka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Napkins_-_isolated.png/960px-Napkins_-_isolated.png",
    ("na-silowni", "Talerz obciążeniowy"): "https://upload.wikimedia.org/wikipedia/commons/1/10/Gewichtschijf.jpg",
    ("na-silowni", "Opaska na nadgarstek"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Black_wrist_sweatband_on_hand.jpg/960px-Black_wrist_sweatband_on_hand.jpg",
    ("na-silowni", "Słuchawki bezprzewodowe"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/AirPods_%28cropped%29.jpg/960px-AirPods_%28cropped%29.jpg",
}

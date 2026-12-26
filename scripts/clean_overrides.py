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
    # Active male athletes ONLY (no retired legends!)
    "sportowcy-mezczyzni": {
        "allow_logos": False,
        "items": [
            ("Lionel Messi", "Lionel Messi", "Lionel Messi"),
            ("Cristiano Ronaldo", "Cristiano Ronaldo", "Cristiano Ronaldo"),
            ("Novak Đoković", "Novak Đoković", "Novak Djokovic", ["Novak Djoković"]),
            ("Carlos Alcaraz", "Carlos Alcaraz", "Carlos Alcaraz"),
            ("Jannik Sinner", "Jannik Sinner", "Jannik Sinner"),
            ("Hubert Hurkacz", "Hubert Hurkacz", "Hubert Hurkacz"),
            ("Kylian Mbappé", "Kylian Mbappé", "Kylian Mbappé"),
            ("Erling Haaland", "Erling Haaland", "Erling Haaland"),
            ("Neymar", "Neymar", "Neymar"),
            ("Vinícius Júnior", "Vinícius Júnior", "Vinícius Júnior"),
            ("Jude Bellingham", "Jude Bellingham", "Jude Bellingham"),
            ("Lamine Yamal", "Lamine Yamal", "Lamine Yamal"),
            ("Dawid Kubacki", "Dawid Kubacki", "Dawid Kubacki"),
            ("Piotr Żyła", "Piotr Żyła", "Piotr Żyła"),
            ("Aleksander Zniszczoł", "Aleksander Zniszczoł", "Aleksander Zniszczoł"),
            ("Bartosz Kurek", "Bartosz Kurek", "Bartosz Kurek"),
            ("Wilfredo León", "Wilfredo León", "Wilfredo León"),
            ("Tomasz Fornal", "Tomasz Fornal", "Tomasz Fornal"),
            ("Aleksander Śliwka", "Aleksander Śliwka", "Aleksander Śliwka"),
            ("Paweł Zatorski", "Paweł Zatorski", "Paweł Zatorski"),
            ("Jakub Kochanowski", "Jakub Kochanowski", "Jakub Kochanowski"),
            ("Bartosz Zmarzlik", "Bartosz Zmarzlik", "Bartosz Zmarzlik"),
            ("Jan Błachowicz", "Jan Błachowicz", "Jan Błachowicz"),
            ("Mateusz Gamrot", "Mateusz Gamrot", "Mateusz Gamrot"),
            ("Mamed Chalidow", "Mamed Chalidow", "Mamed Khalidov"),
            ("Ołeksandr Usyk", "Ołeksandr Usyk", "Oleksandr Usyk"),
            ("Tyson Fury", "Tyson Fury", "Tyson Fury"),
            ("Anthony Joshua", "Anthony Joshua", "Anthony Joshua"),
            ("Tadej Pogačar", "Tadej Pogačar", "Tadej Pogačar"),
            ("Jonas Vingegaard", "Jonas Vingegaard", "Jonas Vingegaard"),
            ("Michał Kwiatkowski", "Michał Kwiatkowski (kolarz)", "Michał Kwiatkowski (cyclist)"),
            ("Rafał Majka", "Rafał Majka", "Rafał Majka"),
            ("Armand Duplantis", "Armand Duplantis", "Armand Duplantis", ["Mondo Duplantis"]),
            ("Max Verstappen", "Max Verstappen", "Max Verstappen"),
            ("Lewis Hamilton", "Lewis Hamilton", "Lewis Hamilton"),
        ],
    },
    # Active basketball players ONLY (NBA & Polish active stars!)
    "koszykarze": {
        "allow_logos": False,
        "items": [
            ("LeBron James", "LeBron James", "LeBron James"),
            ("Stephen Curry", "Stephen Curry", "Stephen Curry"),
            ("Nikola Jokić", "Nikola Jokić", "Nikola Jokić"),
            ("Luka Dončić", "Luka Dončić", "Luka Dončić"),
            ("Giannis Antetokounmpo", "Giannis Antetokounmpo", "Giannis Antetokounmpo"),
            ("Kevin Durant", "Kevin Durant", "Kevin Durant"),
            ("Jeremy Sochan", "Jeremy Sochan", "Jeremy Sochan"),
            ("Victor Wembanyama", "Victor Wembanyama", "Victor Wembanyama"),
            ("Jayson Tatum", "Jayson Tatum", "Jayson Tatum"),
            ("Anthony Edwards", "Anthony Edwards (koszykarz)", "Anthony Edwards (basketball)"),
            ("Shai Gilgeous-Alexander", "Shai Gilgeous-Alexander", "Shai Gilgeous-Alexander"),
            ("Devin Booker", "Devin Booker", "Devin Booker"),
            ("Joel Embiid", "Joel Embiid", "Joel Embiid"),
            ("Anthony Davis", "Anthony Davis", "Anthony Davis"),
            ("Jimmy Butler", "Jimmy Butler", "Jimmy Butler"),
            ("Damian Lillard", "Damian Lillard", "Damian Lillard"),
            ("Kyrie Irving", "Kyrie Irving", "Kyrie Irving"),
            ("Kawhi Leonard", "Kawhi Leonard", "Kawhi Leonard"),
            ("James Harden", "James Harden", "James Harden"),
            ("Russell Westbrook", "Russell Westbrook", "Russell Westbrook"),
            ("Chris Paul", "Chris Paul", "Chris Paul"),
            ("Ja Morant", "Ja Morant", "Ja Morant"),
            ("Jaylen Brown", "Jaylen Brown", "Jaylen Brown"),
            ("Donovan Mitchell", "Donovan Mitchell", "Donovan Mitchell"),
            ("Tyrese Haliburton", "Tyrese Haliburton", "Tyrese Haliburton"),
            ("Zion Williamson", "Zion Williamson", "Zion Williamson"),
            ("Trae Young", "Trae Young", "Trae Young"),
            ("Paolo Banchero", "Paolo Banchero", "Paolo Banchero"),
            ("Mateusz Ponitka", "Mateusz Ponitka", "Mateusz Ponitka"),
            ("Aleksander Balcerowski", "Aleksander Balcerowski", "Aleksander Balcerowski"),
            ("Michał Sokołowski", "Michał Sokołowski", "Michał Sokołowski"),
        ],
    },
    # Core, unmistakable visual school subjects (NO obscure languages or abstract university courses!)
    "przedmioty-szkolne": {
        "allow_logos": False,
        "items": [
            ("Matematyka", "Tablica szkolna", "Calculus"),
            ("Fizyka", "Pryzmat (optyka)", "Prism"),
            ("Chemia", "Probówka", "Chemistry"),
            ("Biologia", "Mikroskop optyczny", "Optical microscope"),
            ("Geografia", "Globus", "Globe"),
            ("Historia", "Zamek w Malborku", "Castle"),
            ("Informatyka", "Kod źródłowy", "Computer programming"),
            ("Plastyka", "Paleta (malarstwo)", "Palette (painting)"),
            ("Muzyka", "Fortepian", "Sheet music"),
            ("Wychowanie fizyczne", "Sala gimnastyczna", "Gymnasium (school)", ["WF"]),
            ("Astronomia", "Układ Słoneczny", "Telescope"),
            ("Technika", "Stolarstwo", "Woodworking"),
            ("Religia", "Biblia", "Church"),
            ("Przyroda", "Las", "Forest"),
            ("Anatomia", "Szkielet człowieka", "Human skeleton"),
            ("Edukacja dla bezpieczeństwa", "Apteczka", "First aid kit", ["EDB"]),
            ("Robotyka", "Robot", "Robotics"),
            ("Język polski", "pl", "flag", ["Polski"]),
            ("Język angielski", "gb", "flag", ["Angielski"]),
            ("Język niemiecki", "de", "flag", ["Niemiecki"]),
            ("Język francuski", "fr", "flag", ["Francuski"]),
            ("Język hiszpański", "es", "flag", ["Hiszpański"]),
        ],
    },
    # Ready-to-eat snacks ONLY (no plants/trees/botanical drawings!)
    "przekaski": {
        "allow_logos": False,
        "items": [
            ("Chipsy", "Chipsy", "Potato chip"),
            ("Popcorn", "Popcorn", "Popcorn"),
            ("Nachos", "Nachos", "Nachos"),
            ("Paluszki słone", "Paluszki (pieczywo)", "Pretzel sticks", ["Paluszki"]),
            ("Precle", "Precel", "Pretzel"),
            ("Krakersy", "Krakers", "Cracker (food)"),
            ("Orzeszki ziemne", "Orzech ziemny", "Peanut", ["Fistaszki"]),
            ("Pistacje", "Pistacja właściwa", "Pistachio"),
            ("Migdały", "Migdałowiec pospolity", "Almond"),
            ("Orzechy włoskie", "Orzech włoski", "Walnut"),
            ("Orzechy nerkowca", "Nanercz zachodni", "Cashew", ["Nerkowce"]),
            ("Orzechy laskowe", "Leszczyna pospolita", "Hazelnut"),
            ("Kabanosy", "Kabanos", "Kabanos"),
            ("Oliwki", "Oliwka europejska", "Olive"),
            ("Chrupki kukurydziane", "Chrupki kukurydziane", "Cheese puffs", ["Chrupki"]),
            ("Grissini", "Grissini", "Breadstick"),
            ("Tosty", "Tost", "Toast (food)"),
            ("Zapiekanka", "Zapiekanka (fast food)", "Zapiekanka"),
            ("Krążki cebulowe", "Krążki cebulowe", "Onion ring"),
            ("Nuggetsy", "Chicken nugget", "Chicken nugget"),
            ("Wafle ryżowe", "Wafel ryżowy", "Puffed rice cakes"),
            ("Rodzynki", "Rodzynki", "Raisin"),
            ("Daktyle", "Daktylowiec właściwy", "Date palm"),
            ("Batonik musli", "Baton zbożowy", "Granola bar"),
            ("Sajgonki", "Sajgonki", "Spring roll"),
            ("Bruschetta", "Bruschetta", "Bruschetta"),
            ("Paluszki serowe", "Mozzarella sticks", "Mozzarella sticks"),
            ("Guacamole", "Guacamole", "Guacamole"),
            ("Hummus", "Hummus", "Hummus"),
            ("Chipsy bananowe", "Chipsy bananowe", "Banana chip"),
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
        "Bób",                 # Plant/pod botanical image
        "Soczewica",           # Botanical plant/seeds
        "Ciecierzyca",         # Botanical plant
        "Rzepa",               # Obscure / similar root
        "Brukiew",             # Obscure / similar root
    },
    "zabawki": {
        "Kalejdoskop",         # Hard to recognize from photo
    },
    "postacie-disneya": {
        "Tygrysek",            # Old 1928 B&W sketch on Wikipedia
        "Kłapouchy",           # Old B&W sketch
        "Prosiaczek",          # Old B&W sketch
        "Kubuś Puchatek",      # Old B&W sketch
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
        "Półka ścienna",       # Too close to Regał na książki
        "Konsola (stolik)",    # Too close to Stół / Biurko
        "Sklepowa lada",       # Not home furniture
        "Szafka pod telewizor", # Too close to Komoda
        "Wyspa kuchenna",      # Too close to Stół / Blat
        "Taboret",             # Too close to Hoker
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
    # Round 2 visually verified replacements:
    ("na-biwaku", "Lina"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Coiled_rope_03235.jpg/500px-Coiled_rope_03235.jpg",
    ("na-biwaku", "Spray na komary"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/An_example_of_ineffective_herbal_insect_repellent.jpg/500px-An_example_of_ineffective_herbal_insect_repellent.jpg",
    ("na-farmie", "Widły"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Heugabel_001.jpg/960px-Heugabel_001.jpg",
    ("na-farmie", "Studnia"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/2015-09_G%C3%B3rki_04_Studnia.jpg/500px-2015-09_G%C3%B3rki_04_Studnia.jpg",
    ("na-farmie", "Zboże"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Sunset-over-the-wheat-field-featured.jpg/500px-Sunset-over-the-wheat-field-featured.jpg",
    ("w-klasie", "Kreda"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Chalk_sticks_in_a_box.jpg/500px-Chalk_sticks_in_a_box.jpg",
    ("w-klasie", "Ekierka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Geodreieck_f%C3%BCr_die_Schule.jpg/500px-Geodreieck_f%C3%BCr_die_Schule.jpg",
    ("z-kamienia", "Gargulec"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Cathedral_Notre-Dame_de_Paris_%28France%29%2C_Gargoyles_in_West_facade_%28cropped%29.JPG/500px-Cathedral_Notre-Dame_de_Paris_%28France%29%2C_Gargoyles_in_West_facade_%28cropped%29.JPG",
    ("z-papieru", "Karton po mleku"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/-2022-02-09_A_2_Litre_carton_of_skimmed_milk%2C_Trimingham%2C_Norfolk_%281%29.JPG/500px--2022-02-09_A_2_Litre_carton_of_skimmed_milk%2C_Trimingham%2C_Norfolk_%281%29.JPG",
    ("owoce", "Arbuz"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Liat_Portal_for_Foodie_Disorder_-_Watermelon_Cross_Section.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Watermelon_Cross_Section.jpg",
    ("pojazdy", "Myśliwiec"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/F-16_June_2008.jpg/960px-F-16_June_2008.jpg",
    ("na-plazy", "Maska i rurka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/United-Service-Agency_Snorkel-Mask.jpg/500px-United-Service-Agency_Snorkel-Mask.jpg",
    ("na-plazy", "Rakiety plażowe"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Matkot_1.jpg/960px-Matkot_1.jpg",
    ("na-plazy", "Parawan plażowy"): "https://upload.wikimedia.org/wikipedia/commons/1/14/Windbreak_on_Nairn_beach_-_geograph.org.uk_-_5120221.jpg",
    ("na-plazy", "Lodówka turystyczna"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/-2019-12-23_33cl_Bottles_of_Super_Bock_in_a_fridge_box%2C_Trimingham_Norfolk.JPG/500px--2019-12-23_33cl_Bottles_of_Super_Bock_in_a_fridge_box%2C_Trimingham_Norfolk.JPG",
    ("w-parku-rozrywki", "Opaska na rękę"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Reading_Festival_Wristband_2006.jpg/500px-Reading_Festival_Wristband_2006.jpg",
    ("zabawki", "Bańki mydlane"): "https://upload.wikimedia.org/wikipedia/commons/0/06/Seifenblasen-3.jpg",
    # Ready-to-eat snacks (no plants/trees):
    ("przekaski", "Orzeszki ziemne"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Roasted_peanuts_in_a_bowl.jpg/500px-Roasted_peanuts_in_a_bowl.jpg",
    ("przekaski", "Pistacje"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/20170530_Pistazie_stacked.jpg/500px-20170530_Pistazie_stacked.jpg",
    ("przekaski", "Migdały"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg/960px-Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg",
    ("przekaski", "Orzechy włoskie"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/20091004_Walnuts.jpg/500px-20091004_Walnuts.jpg",
    ("przekaski", "Orzechy nerkowca"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Anacardos%2C_frutos_secos.jpg/500px-Anacardos%2C_frutos_secos.jpg",
    ("przekaski", "Orzechy laskowe"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Hazelnuts.jpg/500px-Hazelnuts.jpg",
    ("przekaski", "Daktyle"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Dried_dates_1.jpg/500px-Dried_dates_1.jpg",
    ("przekaski", "Rodzynki"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Raisins_01.jpg/960px-Raisins_01.jpg",
    # Grocery-store vegetables (no botanical drawings/flowers):
    ("warzywa", "Marchewka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Vegetable-Carrot-Bundle-wStalks.jpg/960px-Vegetable-Carrot-Bundle-wStalks.jpg",
    ("warzywa", "Por"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Leek_on_white_background_-_0947.jpg/960px-Leek_on_white_background_-_0947.jpg",
    ("warzywa", "Seler"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/C%C3%A9leri-rave-fendu.jpg/960px-C%C3%A9leri-rave-fendu.jpg",
    ("warzywa", "Pietruszka (korzeń)"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Parsley_root_cut.jpg/500px-Parsley_root_cut.jpg",
    ("warzywa", "Czosnek"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Garlic_bulbs_and_cloves.jpg/500px-Garlic_bulbs_and_cloves.jpg",
    ("warzywa", "Cebula"): "https://upload.wikimedia.org/wikipedia/commons/2/25/Sweet_onions_1.jpg",
    ("warzywa", "Ziemniak"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/960px-Patates.jpg",
    # Z papieru verified replacements:
    ("z-papieru", "Paragon"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Sahan_Supermarket_receipt%2C_Hillegersberg%2C_Rotterdam_%282021%29_04.jpg/960px-Sahan_Supermarket_receipt%2C_Hillegersberg%2C_Rotterdam_%282021%29_04.jpg",
    ("z-papieru", "Karteczki samoprzylepne"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Sticky_Note_colors.jpg/500px-Sticky_Note_colors.jpg",
    ("z-papieru", "Ulotka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Tri_Fold_Brochure_Mockup_01.jpg/960px-Tri_Fold_Brochure_Mockup_01.jpg",
    ("z-papieru", "Komiks"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Big_Bad_Wolf_Books_Jakarta_2017_Manga_and_Comic_section.jpg/960px-Big_Bad_Wolf_Books_Jakarta_2017_Manga_and_Comic_section.jpg",
    ("z-papieru", "Pocztówka"): "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/1964_-_Greetings_From_Allentown_-_Postcard_-_Allentown_PA.jpg/960px-1964_-_Greetings_From_Allentown_-_Postcard_-_Allentown_PA.jpg",
}

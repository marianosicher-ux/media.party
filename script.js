// Aquí está el CSV - Datos de superhéroes integrados para evitar problemas de CORS
const csvData = `id,nombre,slug,p_inteligencia,p_fuerza,p_velocidad,p_durabilidad,p_poder,p_combate,a_genero,a_raza,a_altura_cm,a_peso_kg,a_ojos,a_pelo,bio_nombre,bio_alias,bio_lugar_nacimiento,ed_primera_aparicion,anio_aparicion,ed_editorial,bio_inclinacion,trabajo,afiliaciones
7,Adam Monroe,7-adam-monroe,63,10,12,100,100,64,Male,-,-,-,Blue,Blond,-,"Takezo Kensei, Richard Sanders",-,Heroes S02E01 - Four Months Later... (2007),1/1/2007,NBC - Heroes,good,"former samurai swordsman, former British mercenary commander, former soldier in the Confederate Army",-
11,Agent Zero,11-agent-zero,75,28,38,80,72,95,Male,-,191,104,-,-,Christoph Nord,Maverick,Unrevealed location in former East Germany,-,,Marvel Comics,good,"Mercenary, former government operative, freedom fighter","Formerly Weapon X, Weapon Plus, Team X, Cell Six, former bodyguard of Psi-Borg, former agent of Major Barrington"
12,Air-Walker,12-air-walker,50,85,100,85,100,40,Male,-,188,108,Blue,White,Gabriel Lan,-,"Xandar, a planet in the Tranta system, Andromeda galaxy",Fantastic Four #120 (1972),1/1/1972,Marvel Comics,bad,"Former starship captain, Herald of Galactus","Former member of Nova Corps, Heralds of Galactus"
14,Alan Scott,14-alan-scott,63,80,23,90,100,32,Male,-,180,90,Blue,Blond,Alan Ladd Wellington Scott,"Green Lantern, White King, Sentinal",Gotham City,All-American Comics 16 (1940),1/1/1940,DC Comics,good,-,Justice Society of America; Formerly Checkmate; the Sentinels of Magic; Formerly All-Star Squadron
24,Angel,24-angel,63,13,46,64,28,42,Male,-,183,68,Blue,Blond,Warren Kenneth Worthington III,"Formerly Death, Dark Angel, Angel, Avenging Angel, Archangel","Centerport, Long Island, New York",X-Men #54-56 (1969),1/1/1969,Archangel,good,"Adventurer, chairman & principal stockholder of Worthington Industries, former terrorist","X-Men, Mutantes Sans Fronti?res, Hellfire Club; formerly Secret Defenders, X-Factor/X-Terminators, Horsemen of Apocalypse, Defenders, Death's champions, Champions of Los Angeles"
26,Angel Salvadore,26-angel-salvadore,38,10,28,28,56,60,Female,-,163,54,Brown,Black,Angel Salvadore Bohusk,Tempest,-,"New X-Men #118 (November, 2001)",11/1/2001,Tempest,good,-,Formerly New Warriors; Special Class
29,Annihilus,29-annihilus,75,80,47,56,59,64,Male,-,180,90,Green,No Hair,Annihilus,"The Living Death That Walks, Lord of the Negative Zone","Planet of Arthros, Sector 17A, Negative Zone",Fantastic Four Annual #6 (1968),1/1/1968,Marvel Comics,bad,"Conqueror, scavenger",Sometime ally of Blastaar
36,Aquababy,36-aquababy,10,16,12,14,37,14,Male,-,-,-,Blue,Blond,"Arthur Curry, Jr.",-,-,"Aquaman #23 (October, 1965)",10/1/1965,DC Comics,good,-,Aquaman Family
41,Arclight,41-arclight,38,63,23,42,52,70,Female,-,173,57,Violet,Purple,Philippa Sontag,-,Vietnam,"(In shadow) Uncanny X-Men #210 (1986), (fully) X-Factor #10 (1986)",1/1/1986,Marvel Comics,bad,Terrorist,"Marauders formerly, 198, Femizons"
43,Ares,43-ares,75,82,35,80,84,101,Male,-,185,270,Brown,Brown,-,"God of War, Mister Talon, Mars, Warhawk",-,Thor #129 (1966),1/1/1966,Marvel Comics,good,-,"Avengers, Mighty Avengers, Olympic Pantheon; Warhawks"
44,Ariel,44-ariel,50,10,12,14,94,28,Female,-,165,59,Purple,Pink,Ariel,-,-,Fallen Angels #1 (1987),1/1/1987,Marvel Comics,good,"Leader, refugee alien; former alien mutant-hunter and hedonist","X-Men, Formerly Fallen Angels"
45,Armor,45-armor,50,63,12,80,55,54,Female,-,163,50,Black,Black,Hisako Ichiki,"X-Girl, Kid",-,Astonishing X-Men #4 (2004),1/1/2004,Marvel Comics,good,"Adventurer, student","X-Men, formerly: Xavier Institute Student Body, New X-Men"
52,Atom Girl,52-atom-girl,38,10,23,28,38,42,Female,-,168,54,Black,Black,Salu Digby,Shrinking Violet,-,Teen Titans/Legion Special #1 (2004),1/1/2004,DC Comics,good,-,Legion of Super-Heroes
62,Bantam,62-bantam,25,53,23,54,21,56,Male,-,165,54,Brown,Black,Roberto Velasquez,-,-,"Civil War: Front Line #3 (September, 2006)",9/1/2006,Marvel Comics,good,"Adventurer, boxing trainer, former boxer","Captain America, Pro-Registration forces"
68,Batgirl VI,68-batgirl-vi,75,10,23,28,22,80,Female,-,168,61,Blue,Blond,Stephanie Brown,"Steph, Robin, Marion Todd, Spoiler",-,Detective Comics #647. As Batgirl in Batgirl #1 Volume 3 (2009),1/1/2009,Spoiler,good,College student at Gotham University,"The Batman Family, formerly the Birds of Prey, Tim Drake (on-and-off boyfriend)"
72,Battlestar,72-battlestar,50,53,35,74,48,74,Male,-,198,133,Brown,Black,Lemar Hoskins,Bucky,"Chicago, Illinois",Captain America #323 (1986); (as Bucky),1/1/1986,Marvel Comics,good,"Former wrestler, federal operative","Formerly Wild Pack, Bold Urban Commandos (Buckies), former partner of U.S.Agent, operative of the Commission on Superhuman Activities"
78,Ben 10,78-ben-10,10,7,8,10,90,40,Male,-,-,-,-,-,Benjamin Kirby Tennyson,Ben Ten,-,Ben 10 S01E01 (2005),1/1/2005,DC Comics,good,-,-
79,Beta Ray Bill,79-beta-ray-bill,63,80,35,95,100,84,Male,-,201,216,-,No Hair,Beta Ray Bill (translation of his Korbinite name),"Beta Ray Thor, Simon Walters",Burning Galaxy,Thor #337 (1966),1/1/1966,Marvel Comics,good,Guardian of the Korbinite race,"ally of the Asgardians, Thor Corps, Star Masters"
82,Big Daddy,82-big-daddy,38,10,12,32,22,64,Male,-,-,-,-,-,Damon Macready,-,-,Kick-Ass #4 (2018),1/1/2018,Icon Comics,good,-,-
83,Big Man,83-big-man,75,12,23,28,19,70,Male,-,165,71,Blue,Brown,Frederick Foswell,Patch,-,Amazing Spider-Man # 10 (1964),1/1/1964,Marvel Comics,bad,"Reporter, professional criminal","Daily Bugle, the Enforcers"
88,Bird-Brain,88-bird-brain,25,10,35,28,21,42,-,-,-,-,-,-,-,Bird-Boy,-,"The New Mutants #56 (October, 1987)",10/1/1987,Marvel Comics,good,-,"New Mutants, Ani-Mate"
95,Black Adam,95-black-adam,88,100,92,100,100,56,Male,-,191,113,Brown,Black,Teth-Adam,"Hassan Bari, Theo Adam, Mighty Adam, Khem-Adam","Kahndaq, Egypt","Marvel Family #1 (December, 1945)",12/1/1945,DC Comics,bad,-,"None; Formerly the Black Marvel Family, Society of Villains, Injustice Society, Justice Society of America"
103,Black Lightning,103-black-lightning,50,11,53,28,70,75,Male,-,185,90,Brown,No Hair,Jefferson Pierce,-,-,Black Lightning #1 (April 1977),4/1/1977,DC Comics,good,"Crime Fighter, High School teacher, Former gold-medal-winning Olympic Decathlete, formerly Secretary of Education under Presidents Pete Ross and Lex Luthor.","Justice League of America (current), formerly Presidential Cabinet, The Outsiders (sporadically), Batman's Brother Eye attack group"
104,Black Mamba,104-black-mamba,75,10,35,42,88,65,Female,-,170,52,Green,Black,Tanya Sealy,Tanya Sweet,"Chicago, Illinois",Marvel Two-In-One #64 (1980),1/1/1980,Marvel Comics,bad,"Mercenary, professional criminal, former call girl","Serpent Squad, Serpent Society, BAD Girls"
110,Blackwing,110-blackwing,38,10,35,32,20,56,Male,-,185,86,Blue,Black,Joseph Manfredi,"Blackwing, Joe Manfredi, Joe Silvermane, Guiseppi Manfredi",Professional Criminal,"Daredevil #118 (February, 1975)",2/1/1975,Marvel Comics,bad,-,"Heavy Mettle; (formerly) Masters of Evil, Skeleton Crew, Circus of Crime; (formerly) division leader of Hydra"
114,Bling!,114-bling!,69,14,12,90,52,28,Female,-,168,68,-,-,Roxanne Washington,-,-,X-Men #171 (2005),1/1/2005,Marvel Comics,good,-,-
118,Blizzard II,118-blizzard-ii,38,10,27,42,47,56,Male,-,175,77,Brown,Brown,Donald Gill,-,"Newark, Delaware",Iron Man #223 (1987),1/1/1987,Marvel Comics,bad,Adventurer; former mercenary and professional criminal,"Formerly Thunderbolts, Hammer Industries"
119,Blob,119-blob,10,83,23,95,28,72,Male,-,178,230,Brown,Brown,Frederick J. Dukes,-,"Lubbock, Texas",X-Men #3 (1964),1/1/1964,Marvel Comics,bad,"Former criminal, terrorist, government agent, carnival performer","X-Cell, formerly X-Corps, Magneto's army, Brotherhood Of Evil Mutants, Freedom Force, Factor Three, former partner of Unus"
135,Box IV,135-box-iv,50,75,23,28,11,56,-,-,-,-,Brown,Brown / Black,Madison Jeffries,"Gemini, Jack-In-The-Box",Place of birth unknown,Alpha Flight #16 (1984),1/1/1984,Gemini V,good,"Inventor, former soldier","Alpha Flight, Gamma Flight, Zodiac, Team_Weapon_X"
137,Brainiac 5,137-brainiac-5,100,10,23,28,60,32,Male,-,170,61,Green,Blond,Querl Dox,-,-,Action Comics #276 (1961),1/1/1961,DC Comics,good,-,Legion of Super-Heroes
146,Callisto,146-callisto,63,53,23,42,52,85,Female,-,175,74,Blue,Black,Callisto,-,-,X-MEN (1963) (first series) #169,1/1/1963,Marvel Comics,bad,-,"Excalibur, Morlocks, Gene Nation"
148,Cannonball,148-cannonball,50,28,67,99,94,56,Male,-,183,81,Blue,Blond,Samuel Zachery Guthrie,"Formerly Samson Guthry, Sam Guthrie, Jet-Ass","Cumberland County, Kentucky",Marvel Graphic Novel #4 (1982),1/1/1982,Marvel Comics,good,"Adventurer, peacekeeper, former student, mercenary, miner","X-Men, formerly X.S.E., Mutant Liberation Front, X-Treme X-Men, X-Corporation, X-Force, New Mutants, Hellions, Hellfire Club"
170,Chameleon,170-chameleon,88,10,12,28,28,28,Male,-,-,-,-,-,Dmitri Anatoly Smerdyakov Kravinoff,"Dr. Ashley Kafka, Dr. Turner, J. Jonah Jameson, Torpedo, Rick Jones, Dr. Henry Pym, Peter Parker, Captain George Stacy, Dr. Robert Bruce Banner, General",Russia,Amazing Spider-Man #1 (1963),1/1/1963,DC Comics,bad,-,"The Exterminators; formerly Sinister Six, Sinister Twelve"
171,Changeling,171-changeling,63,10,23,42,64,64,Male,-,180,81,Brown,Black,Kevin Sidney,"Professor X, Professor Charles Xavier",-,"Uncanny X-Men #35 (August, 1967)",8/1/1967,Marvel Comics,bad,"Former substitute teacher, adventurer, subversive","Formerly X-Humed, X-Men, Factor Three"
176,Chuck Norris,176-chuck-norris,50,80,47,56,42,99,Male,-,178,0,-,-,Carlos Ray Norris,Chuck,"Ryan, Oklahoma, United States",-,,,good,-,-
178,Claire Bennet,178-claire-bennet,38,9,12,100,90,28,Female,-,-,-,Blue,Blond,Claire Bennet,"Vivian Lewis, Claire Butler",-,Heroes S01E01 (2006),1/1/2006,NBC - Heroes,good,"High school student, cheerleader",-`;

// Configuración del scatterplot
const margin = { top: 40, right: 40, bottom: 60, left: 60 };
const width = 800 - margin.left - margin.right;
const height = 500 - margin.top - margin.bottom;

// Función para parsear CSV
function parseCSV(csv) {
    const lines = csv.split('\n');
    const headers = lines[0].split(',');
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
            const values = lines[i].split(',');
            const row = {};
            headers.forEach((header, index) => {
                row[header.trim()] = values[index] ? values[index].trim() : '';
            });
            data.push(row);
        }
    }
    
    return data;
}

// Función para obtener color según género
function getGenderColor(gender) {
    switch(gender) {
        case 'Male':
            return '#3498db';
        case 'Female':
            return '#e74c3c';
        default:
            return '#9b59b6';
    }
}

// Función para generar URL de imagen del superhéroe
function getHeroImageUrl(heroName, heroId) {
    // Limpiar el nombre para URL
    const cleanName = heroName.toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .replace(/--+/g, '-')
        .trim();
    
    // Usar Superhero API
    return `https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/${heroId}-${cleanName}.jpg`;
}

// Función para crear fallback de imagen
function createImageFallback(heroName, gender) {
    const color = getGenderColor(gender);
    const initial = heroName.charAt(0).toUpperCase();
    
    return {
        type: 'fallback',
        color: color,
        initial: initial,
        name: heroName
    };
}

// Función para crear el scatterplot
function createScatterplot() {
    // Parsear datos
    const data = parseCSV(csvData);
    
    // Filtrar datos válidos (que tengan valores numéricos para inteligencia y fuerza)
    const validData = data.filter(d => 
        d.p_inteligencia && d.p_fuerza && 
        !isNaN(parseInt(d.p_inteligencia)) && 
        !isNaN(parseInt(d.p_fuerza)) &&
        d.a_genero
    );
    
    console.log(`Datos válidos: ${validData.length} de ${data.length}`);
    
    // Crear SVG
    const svg = d3.select('#scatterplot')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom);
    
    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Escalas
    const xScale = d3.scaleLinear()
        .domain(d3.extent(validData, d => parseInt(d.p_inteligencia)))
        .range([0, width]);
    
    const yScale = d3.scaleLinear()
        .domain(d3.extent(validData, d => parseInt(d.p_fuerza)))
        .range([height, 0]);
    
    // Ejes
    const xAxis = d3.axisBottom(xScale)
        .ticks(10)
        .tickFormat(d => d);
    
    const yAxis = d3.axisLeft(yScale)
        .ticks(10)
        .tickFormat(d => d);
    
    // Agregar ejes
    g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(xAxis);
    
    g.append('g')
        .attr('class', 'axis')
        .call(yAxis);
    
    // Etiquetas de ejes
    g.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(${width/2}, ${height + 40})`)
        .style('text-anchor', 'middle')
        .text('Inteligencia');
    
    g.append('text')
        .attr('class', 'axis-label')
        .attr('transform', 'rotate(-90)')
        .attr('y', -40)
        .attr('x', -height/2)
        .style('text-anchor', 'middle')
        .text('Fuerza');
    
    // Grid lines
    g.append('g')
        .attr('class', 'grid')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(xScale)
            .tickSize(-height)
            .tickFormat('')
        )
        .selectAll('.tick line')
        .attr('class', 'grid-line');
    
    g.append('g')
        .attr('class', 'grid')
        .call(d3.axisLeft(yScale)
            .tickSize(-width)
            .tickFormat('')
        )
        .selectAll('.tick line')
        .attr('class', 'grid-line');
    
    // Crear tooltip
    const tooltip = d3.select('body').append('div')
        .attr('class', 'tooltip')
        .style('opacity', 0);
    
    // Imágenes de superhéroes
    const images = g.selectAll('.hero-image')
        .data(validData)
        .enter().append('g')
        .attr('class', 'hero-image')
        .attr('transform', d => `translate(${xScale(parseInt(d.p_inteligencia))},${yScale(parseInt(d.p_fuerza))})`);
    
    // Agregar imágenes
    images.append('image')
        .attr('class', 'scatter-image')
        .attr('x', -20)
        .attr('y', -20)
        .attr('width', 40)
        .attr('height', 40)
        .attr('xlink:href', d => getHeroImageUrl(d.nombre, d.id))
        .on('mouseover', function(event, d) {
            tooltip.transition()
                .duration(200)
                .style('opacity', .9);
            
            const imageUrl = getHeroImageUrl(d.nombre, d.id);
            tooltip.html(`
                <div class="tooltip-title">${d.nombre}</div>
                <div class="tooltip-content">
                    <img src="${imageUrl}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; float: left; margin-right: 10px; margin-bottom: 5px;" 
                         onerror="this.style.display='none'">
                    <strong>Editorial:</strong> ${d.ed_editorial}<br/>
                    <strong>Género:</strong> ${d.a_genero}<br/>
                    <strong>Inteligencia:</strong> ${d.p_inteligencia}<br/>
                    <strong>Fuerza:</strong> ${d.p_fuerza}<br/>
                    <strong>Velocidad:</strong> ${d.p_velocidad}<br/>
                    <strong>Durabilidad:</strong> ${d.p_durabilidad}<br/>
                    <strong>Poder:</strong> ${d.p_poder}<br/>
                    <strong>Combate:</strong> ${d.p_combate}
                </div>
            `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 28) + 'px')
                .classed('show', true);
        })
        .on('mouseout', function() {
            tooltip.transition()
                .duration(500)
                .style('opacity', 0)
                .classed('show', false);
        })
        .on('error', function(event, d) {
            // Si la imagen falla, crear un fallback
            const fallback = createImageFallback(d.nombre, d.a_genero);
            
            // Crear círculo de fallback
            d3.select(this.parentNode)
                .append('circle')
                .attr('class', 'scatter-fallback')
                .attr('cx', 0)
                .attr('cy', 0)
                .attr('r', 20)
                .attr('fill', fallback.color)
                .attr('opacity', 0.8);
            
            // Crear texto de fallback
            d3.select(this.parentNode)
                .append('text')
                .attr('class', 'fallback-text')
                .attr('x', 0)
                .attr('y', 0)
                .text(fallback.initial);
            
            // Ocultar la imagen que falló
            d3.select(this).style('display', 'none');
        });
    
    // Estadísticas
    const stats = {
        total: validData.length,
        male: validData.filter(d => d.a_genero === 'Male').length,
        female: validData.filter(d => d.a_genero === 'Female').length,
        other: validData.filter(d => d.a_genero !== 'Male' && d.a_genero !== 'Female').length
    };
    
    console.log('Estadísticas:', stats);
}

// Inicializar el gráfico cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    createScatterplot();
});

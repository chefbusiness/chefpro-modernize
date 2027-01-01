// Extractos públicos de los archivos. Las fichas de APPCC usan su galería del kit.
type Preview = Readonly<{
  src: string;
  title: string;
  alt: string;
  highlight: string;
  caption: string;
}>;

const previews: Readonly<Record<string, readonly Preview[]>> = {
  "ai-prompts-for-restaurants": [
    {
      "src": "/images/productos-digitales/ai-prompts-for-restaurants/muestras/01-97bb37bee8.webp",
      "title": "Creative cooking",
      "alt": "Creative cooking. From an ingredient to a signature dish",
      "highlight": "From an ingredient to a signature dish",
      "caption": "Try the recipe prompt with a seasonal ingredient and the equipment you already have."
    },
    {
      "src": "/images/productos-digitales/ai-prompts-for-restaurants/muestras/02-1d5d2569c1.webp",
      "title": "Costs and waste",
      "alt": "Costs and waste. A closer look at food costs",
      "highlight": "A closer look at food costs",
      "caption": "Use the management prompts to review a recipe, check its yield and ask where you might be losing money."
    },
    {
      "src": "/images/productos-digitales/ai-prompts-for-restaurants/muestras/03-d3052835b9.webp",
      "title": "Catering and events",
      "alt": "Catering and events. Plan an off-site service",
      "highlight": "Plan an off-site service",
      "caption": "Give the prompt a guest count, a venue and a list of the equipment your team can bring."
    }
  ],
  "bakery-business-plan": [
    {
      "src": "/images/productos-digitales/bakery-business-plan/muestras/01-bd03d35140.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 210 transactions per day",
      "highlight": "210 transactions per day",
      "caption": "The worked example uses 310 operating days per year and an average of $10 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/bakery-business-plan/muestras/02-d5156ca7ee.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $1,500 in the opening budget",
      "highlight": "$1,500 in the opening budget",
      "caption": "LLC formation and legal. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/bakery-business-plan/muestras/03-cec20383bd.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $651,000 in first-year sales",
      "highlight": "$651,000 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "bakery-checklist-templates": [
    {
      "src": "/images/productos-digitales/bakery-checklist-templates/muestras/01-182df3314d.webp",
      "title": "Sourdough starter",
      "alt": "Starter log with a 1:1:1 feeding, pH 4.0 and a 77 °F reading.",
      "highlight": "The morning feeding",
      "caption": "Record the feeding ratio and check pH, temperature and the float test before mixing dough."
    },
    {
      "src": "/images/productos-digitales/bakery-checklist-templates/muestras/02-5f60201119.webp",
      "title": "Bakery counter",
      "alt": "Bakery display checklist with bread varieties and pastry counts.",
      "highlight": "Eight types of bread",
      "caption": "Arrange the loaves, check labels and count sweet and savory pastries for the display."
    },
    {
      "src": "/images/productos-digitales/bakery-checklist-templates/muestras/03-897c72c7b8.webp",
      "title": "Early shift",
      "alt": "Bakery opening sheet with assigned duties and start times.",
      "highlight": "The first bake of the day",
      "caption": "Start the ovens and proofer, check the starter and scale ingredients for the first mix."
    }
  ],
  "bar-business-plan": [
    {
      "src": "/images/productos-digitales/bar-business-plan/muestras/01-b6a0532e90.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 95 covers per day",
      "highlight": "95 covers per day",
      "caption": "The worked example uses 360 operating days per year and an average of $27 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/bar-business-plan/muestras/02-74026057ac.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $2,500 in the opening budget",
      "highlight": "$2,500 in the opening budget",
      "caption": "LLC formation + legal. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/bar-business-plan/muestras/03-4cc2283b19.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $923,400 in first-year sales",
      "highlight": "$923,400 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "bar-checklist-templates": [
    {
      "src": "/images/productos-digitales/bar-checklist-templates/muestras/01-9d3bb323d6.webp",
      "title": "Cocktail station",
      "alt": "Cocktail station checklist with completed stock checks and prep assignments.",
      "highlight": "Before the first round",
      "caption": "Check the base spirits and vermouth, then track the batches, infusions and syrups for the shift."
    },
    {
      "src": "/images/productos-digitales/bar-checklist-templates/muestras/02-a11a9c82fe.webp",
      "title": "Barback duties",
      "alt": "Barback checklist with ice refills and glassware duties.",
      "highlight": "Keep ice and glasses moving",
      "caption": "Follow the glassware from the tables to the washer while the barback keeps the ice stocked."
    },
    {
      "src": "/images/productos-digitales/bar-checklist-templates/muestras/03-6e2ca6d7fa.webp",
      "title": "Cocktail night",
      "alt": "Cocktail event checklist with advance prep and deadlines.",
      "highlight": "Two days before the tasting",
      "caption": "Split the special menu, extra orders and house syrups between the lead bartender and the manager."
    }
  ],
  "bbq-catering-business-plan": [
    {
      "src": "/images/productos-digitales/bbq-catering-business-plan/muestras/01-aece8c9d72.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 150 events per year",
      "highlight": "150 events per year",
      "caption": "The worked example uses 75 guests per event and an average of $38 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/bbq-catering-business-plan/muestras/02-d1552ccb7d.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $20,000 in the opening budget",
      "highlight": "$20,000 in the opening budget",
      "caption": "Smoker trailer. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/bbq-catering-business-plan/muestras/03-eb71828e39.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $427,500 in first-year sales",
      "highlight": "$427,500 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "burger-joint-checklist-templates": [
    {
      "src": "/images/productos-digitales/burger-joint-checklist-templates/muestras/01-fca9e9f165.webp",
      "title": "Grill station",
      "alt": "Burger grill checklist with start times and completed prep tasks.",
      "highlight": "Ready for the first order",
      "caption": "Preheat the griddle, check the patties and get the smash press ready for service."
    },
    {
      "src": "/images/productos-digitales/burger-joint-checklist-templates/muestras/02-d782c9e870.webp",
      "title": "Line cook duties",
      "alt": "Line cook checklist showing prepared toppings, sauces and cheese.",
      "highlight": "Build the burger station",
      "caption": "Check the toppings, sauces and cheese before arranging the line for service."
    },
    {
      "src": "/images/productos-digitales/burger-joint-checklist-templates/muestras/03-5b9b99c8d7.webp",
      "title": "Burger Week",
      "alt": "Burger promotion checklist with planning deadlines and assignments.",
      "highlight": "A limited-time menu",
      "caption": "Schedule special recipes, ingredient orders, menu artwork and team training."
    }
  ],
  "burger-restaurant-business-plan": [
    {
      "src": "/images/productos-digitales/burger-restaurant-business-plan/muestras/01-9a98da22c4.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 195 covers per day",
      "highlight": "195 covers per day",
      "caption": "The worked example uses 360 operating days per year and an average of $16.50 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/burger-restaurant-business-plan/muestras/02-1324faba5c.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $12,000 in the opening budget",
      "highlight": "$12,000 in the opening budget",
      "caption": "Architect, MEP & hood drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/burger-restaurant-business-plan/muestras/03-d5f5d37fed.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $1,158,300 in first-year sales",
      "highlight": "$1,158,300 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "catering-business-plan": [
    {
      "src": "/images/productos-digitales/catering-business-plan/muestras/01-c35dcc0913.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 180 events per year",
      "highlight": "180 events per year",
      "caption": "The worked example uses 60 guests per event and an average of $60 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/catering-business-plan/muestras/02-cefa253d0a.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $32,000 in the opening budget",
      "highlight": "$32,000 in the opening budget",
      "caption": "Refrigerated cargo van. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/catering-business-plan/muestras/03-c4a624e055.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $648,000 in first-year sales",
      "highlight": "$648,000 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "catering-checklist-templates": [
    {
      "src": "/images/productos-digitales/catering-checklist-templates/muestras/01-85a3017bf6.webp",
      "title": "Event production",
      "alt": "Catering production sheet with 80 covers, four vendors and purchasing notes.",
      "highlight": "Dinner for 80",
      "caption": "The prep lead checks the event order, splits the shopping list across four vendors and flags a fruit order."
    },
    {
      "src": "/images/productos-digitales/catering-checklist-templates/muestras/02-3a9f663ac2.webp",
      "title": "Transport and delivery",
      "alt": "Catering transport checklist with a van assignment and a missing probe.",
      "highlight": "Before loading the van",
      "caption": "Track the vehicle check, refrigeration and fuel, then see what the emergency kit still needs."
    },
    {
      "src": "/images/productos-digitales/catering-checklist-templates/muestras/03-7e658a19a2.webp",
      "title": "Wedding service",
      "alt": "Wedding checklist with guest count, tables and children's meals.",
      "highlight": "96 guests at 12 tables",
      "caption": "Confirm the seating plan and six kids’ meals before signing off on the service schedule."
    }
  ],
  "chocolate-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/chocolate-shop-checklist-templates/muestras/01-c1f81291dc.webp",
      "title": "Chocolate tempering",
      "alt": "Chocolate prep sheet with sample weights for three couvertures.",
      "highlight": "Three types of couverture",
      "caption": "Check the dark, milk and white chocolate on hand before weighing the next batch."
    },
    {
      "src": "/images/productos-digitales/chocolate-shop-checklist-templates/muestras/02-3e9b8a8f45.webp",
      "title": "Chocolatier duties",
      "alt": "Chocolatier checklist with a batch number, weight and 96 bonbons.",
      "highlight": "A run of 96 bonbons",
      "caption": "Connect the production order to the ingredients, the dark couverture and the finished count."
    },
    {
      "src": "/images/productos-digitales/chocolate-shop-checklist-templates/muestras/03-fb8f13e8fc.webp",
      "title": "Holiday sales",
      "alt": "Holiday chocolate plan with eight items, packaging and production shifts.",
      "highlight": "Eight items in the gift collection",
      "caption": "Plan the catalog, order 80 boxes and line up two shifts ahead of presales."
    }
  ],
  "coffee-cart-business-plan": [
    {
      "src": "/images/productos-digitales/coffee-cart-business-plan/muestras/01-26b1d45746.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 170 events per year",
      "highlight": "170 events per year",
      "caption": "The worked example uses 95 guests per event and an average of $12.60 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/coffee-cart-business-plan/muestras/02-29d108f322.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $13,400 in the opening budget",
      "highlight": "$13,400 in the opening budget",
      "caption": "Espresso cart. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/coffee-cart-business-plan/muestras/03-50ecf32db7.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $203,490 in first-year sales",
      "highlight": "$203,490 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "coffee-shop-business-plan": [
    {
      "src": "/images/productos-digitales/coffee-shop-business-plan/muestras/01-046defcf7b.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 145 customers per day",
      "highlight": "145 customers per day",
      "caption": "The worked example uses 340 operating days per year and an average of $11 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/coffee-shop-business-plan/muestras/02-c65b63dd7a.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $1,500 in the opening budget",
      "highlight": "$1,500 in the opening budget",
      "caption": "LLC formation and legal. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/coffee-shop-business-plan/muestras/03-358a8a524e.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $542,300 in first-year sales",
      "highlight": "$542,300 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "coffee-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/coffee-shop-checklist-templates/muestras/01-25bddc524d.webp",
      "title": "Espresso bar",
      "alt": "Opening checklist for the espresso machine with scheduled tasks and initials.",
      "highlight": "The first shot of the day",
      "caption": "Follow the barista from machine warm-up through the test shot and pressure check."
    },
    {
      "src": "/images/productos-digitales/coffee-shop-checklist-templates/muestras/02-cff718cf1a.webp",
      "title": "Pastry case",
      "alt": "Pastry case checklist with baking and decorating tasks.",
      "highlight": "From oven to display",
      "caption": "Plan the morning bake and check which cakes and pastries still need finishing."
    },
    {
      "src": "/images/productos-digitales/coffee-shop-checklist-templates/muestras/03-3c59b83d4c.webp",
      "title": "Sunday brunch",
      "alt": "Brunch prep sheet with reservations, ingredient orders and assigned days.",
      "highlight": "Saturday prep for Sunday guests",
      "caption": "Review reservations, extra orders and menu prep before the weekend rush."
    }
  ],
  "fine-dining-checklist-templates": [
    {
      "src": "/images/productos-digitales/fine-dining-checklist-templates/muestras/01-d84890d8b0.webp",
      "title": "Long-lead prep",
      "alt": "Long-lead prep sheet with stock batches and measured quantities.",
      "highlight": "Stocks that start days ahead",
      "caption": "Track the batches of brown stock and consommé alongside the quantities of dashi and poultry glace."
    },
    {
      "src": "/images/productos-digitales/fine-dining-checklist-templates/muestras/02-90c2ad8d5a.webp",
      "title": "Sommelier duties",
      "alt": "Sommelier checklist with five wines and an alternative pairing.",
      "highlight": "Seven courses and five wines",
      "caption": "Review menu changes, prepare a kombucha pairing and brief the dining room team."
    },
    {
      "src": "/images/productos-digitales/fine-dining-checklist-templates/muestras/03-346d6b4f23.webp",
      "title": "Tasting menu",
      "alt": "Pairing plan with fino, cava and riesling alongside the first courses.",
      "highlight": "A pour for each course",
      "caption": "Pair the snack with fino and the next course with cava, recording the pour for each glass."
    }
  ],
  "food-cost-menu-engineering-guide": [
    {
      "src": "/images/productos-digitales/food-cost-menu-engineering-guide/muestras/01-296b947dc5.webp",
      "title": "Trim loss",
      "alt": "Trim loss. What can you serve from a case?",
      "highlight": "What can you serve from a case?",
      "caption": "Follow the product from purchase weight to edible yield before working out the cost of each portion."
    },
    {
      "src": "/images/productos-digitales/food-cost-menu-engineering-guide/muestras/02-88445748a9.webp",
      "title": "Recipe costing",
      "alt": "Recipe costing. The numbers behind one dish",
      "highlight": "The numbers behind one dish",
      "caption": "See how the recipe card brings quantities and unit costs together for a single portion."
    },
    {
      "src": "/images/productos-digitales/food-cost-menu-engineering-guide/muestras/03-5aa700e780.webp",
      "title": "Menu engineering",
      "alt": "Menu engineering. Which dishes earn their space?",
      "highlight": "Which dishes earn their space?",
      "caption": "Compare contribution margin with the number of portions sold when reviewing your menu."
    }
  ],
  "food-cost-templates": [
    {
      "src": "/images/productos-digitales/food-cost-templates/muestras/01-ed303126a5.webp",
      "title": "Tenderloin cost card",
      "alt": "Tenderloin cost card. A 7 oz portion",
      "highlight": "A 7 oz portion",
      "caption": "See how trimming changes the weight you need to buy for a single serving."
    },
    {
      "src": "/images/productos-digitales/food-cost-templates/muestras/02-f40b51e70e.webp",
      "title": "Pour cost",
      "alt": "Pour cost. A 1.5 fl oz measure of gin",
      "highlight": "A 1.5 fl oz measure of gin",
      "caption": "The recipe converts a price per liter to the cost of the pour before adding tonic and garnish."
    },
    {
      "src": "/images/productos-digitales/food-cost-templates/muestras/03-2bba615688.webp",
      "title": "Chocolate cake",
      "alt": "Chocolate cake. One batch, 12 servings",
      "highlight": "One batch, 12 servings",
      "caption": "See how the sheet converts purchase units into ingredient quantities for a whole cake."
    },
    {
      "src": "/images/productos-digitales/food-cost-templates/muestras/04-1f8970b674.webp",
      "title": "Monthly food cost",
      "alt": "Monthly food cost. February hits 36.7%",
      "highlight": "February hits 36.7%",
      "caption": "Compare the 30% target with actual usage and net sales to find the month that needs a closer look."
    }
  ],
  "food-truck-business-plan": [
    {
      "src": "/images/productos-digitales/food-truck-business-plan/muestras/01-cf3cf25a87.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 80 customers per day",
      "highlight": "80 customers per day",
      "caption": "The worked example uses 260 operating days per year and an average of $14 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/food-truck-business-plan/muestras/02-8b3fa57d02.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $45,000 in the opening budget",
      "highlight": "$45,000 in the opening budget",
      "caption": "Food truck or trailer. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/food-truck-business-plan/muestras/03-86273501f3.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $291,200 in first-year sales",
      "highlight": "$291,200 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "food-truck-checklist-templates": [
    {
      "src": "/images/productos-digitales/food-truck-checklist-templates/muestras/01-8c580dbf82.webp",
      "title": "Truck setup",
      "alt": "Food truck arrival at spot 12 with setup duties and time estimates.",
      "highlight": "Arrival at spot 12",
      "caption": "Check who levels the truck, who connects the power and how long each setup task takes."
    },
    {
      "src": "/images/productos-digitales/food-truck-checklist-templates/muestras/02-f8c46a4e69.webp",
      "title": "Vehicle checks",
      "alt": "Food truck vehicle checklist with pre-trip observations.",
      "highlight": "Before heading out",
      "caption": "Review fuel, tires, lights and paperwork before securing the kitchen equipment."
    },
    {
      "src": "/images/productos-digitales/food-truck-checklist-templates/muestras/03-8e2a94eea3.webp",
      "title": "Permits and events",
      "alt": "Food truck permits and insurance tracker with assignments and notes.",
      "highlight": "Paperwork for the next stop",
      "caption": "Organize licenses and insurance by lead time and record which documents are on file."
    }
  ],
  "ghost-kitchen-checklist-templates": [
    {
      "src": "/images/productos-digitales/ghost-kitchen-checklist-templates/muestras/01-70e0ab2a49.webp",
      "title": "Packing station",
      "alt": "Packing station with brand-specific packaging, printer checks and initials.",
      "highlight": "Each brand has its own packaging",
      "caption": "Set out containers and bags by brand, then check the label printer and seals."
    },
    {
      "src": "/images/productos-digitales/ghost-kitchen-checklist-templates/muestras/02-39bc16e89f.webp",
      "title": "Delivery apps",
      "alt": "Delivery app manager's opening checklist with menus and daily offers.",
      "highlight": "Before taking orders",
      "caption": "Check the tablets, activate the brands and review menus and promotions on each app."
    },
    {
      "src": "/images/productos-digitales/ghost-kitchen-checklist-templates/muestras/03-057fee8eaa.webp",
      "title": "Friday night rush",
      "alt": "Ghost kitchen prep list for the Friday and Saturday rush.",
      "highlight": "Thursday prep for the weekend",
      "caption": "Order extra ingredients and packaging and confirm additional staff for the busiest shifts."
    }
  ],
  "guia-chocolateria-obrador": [
    {
      "src": "/images/productos-digitales/guia-chocolateria-obrador/muestras/01-a8bacbaf22.webp",
      "title": "Carta de apertura",
      "alt": "Carta de apertura. Una primera colección de chocolate",
      "highlight": "Una primera colección de chocolate",
      "caption": "Organiza el surtido que vas a producir antes de decidir cuántos moldes y equipos necesitas."
    },
    {
      "src": "/images/productos-digitales/guia-chocolateria-obrador/muestras/02-3da63cb575.webp",
      "title": "Clima del obrador",
      "alt": "Clima del obrador. Antes de encender la atemperadora",
      "highlight": "Antes de encender la atemperadora",
      "caption": "Revisa cómo influyen el calor y la humedad del local en el trabajo con chocolate."
    },
    {
      "src": "/images/productos-digitales/guia-chocolateria-obrador/muestras/03-93329d5822.webp",
      "title": "Maquinaria",
      "alt": "Maquinaria. Qué compras con el primer presupuesto",
      "highlight": "Qué compras con el primer presupuesto",
      "caption": "Compara las necesidades de producción con el equipo que requiere cada elaboración."
    }
  ],
  "guia-churreria-chocolateria": [
    {
      "src": "/images/productos-digitales/guia-churreria-chocolateria/muestras/01-3e9eba8b33.webp",
      "title": "Carta de apertura",
      "alt": "Carta de apertura. Churros, porras y chocolate",
      "highlight": "Churros, porras y chocolate",
      "caption": "Piensa qué combinaciones vas a servir y cómo cambia el trabajo en la franja de desayunos."
    },
    {
      "src": "/images/productos-digitales/guia-churreria-chocolateria/muestras/02-8f2e99865e.webp",
      "title": "Distribución del local",
      "alt": "Distribución del local. La cola a primera hora",
      "highlight": "La cola a primera hora",
      "caption": "Sigue el recorrido del pedido desde la fritura hasta el mostrador cuando se acumulan los clientes."
    },
    {
      "src": "/images/productos-digitales/guia-churreria-chocolateria/muestras/03-600606c3cd.webp",
      "title": "Escandallo del churro",
      "alt": "Escandallo del churro. ¿Cuánto cuesta una ración?",
      "highlight": "¿Cuánto cuesta una ración?",
      "caption": "Revisa los ingredientes y el rendimiento de la masa antes de decidir el precio de venta."
    }
  ],
  "guia-dark-kitchen": [
    {
      "src": "/images/productos-digitales/guia-dark-kitchen/muestras/01-8e3d6b12bd.webp",
      "title": "Cocina para reparto",
      "alt": "Cocina para reparto. Qué cambia cuando no hay sala",
      "highlight": "Qué cambia cuando no hay sala",
      "caption": "Identifica los recursos que siguen haciendo falta para preparar pedidos y entregarlos a tiempo."
    },
    {
      "src": "/images/productos-digitales/guia-dark-kitchen/muestras/02-d403cde957.webp",
      "title": "Modelos de negocio",
      "alt": "Modelos de negocio. Elegir dónde producir",
      "highlight": "Elegir dónde producir",
      "caption": "Compara el uso de una cocina propia con otros formatos antes de comprometerte con el alquiler."
    },
    {
      "src": "/images/productos-digitales/guia-dark-kitchen/muestras/03-1de04b3a9d.webp",
      "title": "Punto de equilibrio",
      "alt": "Punto de equilibrio. Pedidos para cubrir gastos",
      "highlight": "Pedidos para cubrir gastos",
      "caption": "Prueba el cálculo con el margen que queda en cada venta después del reparto."
    }
  ],
  "guia-food-cost-ingenieria-menu": [
    {
      "src": "/images/productos-digitales/guia-food-cost-ingenieria-menu/muestras/01-851f7c97ef.webp",
      "title": "Mermas y rendimiento",
      "alt": "Mermas y rendimiento. Del peso de compra a las raciones",
      "highlight": "Del peso de compra a las raciones",
      "caption": "Sigue la merma del producto hasta saber cuánto cuesta la parte que realmente llega al plato."
    },
    {
      "src": "/images/productos-digitales/guia-food-cost-ingenieria-menu/muestras/02-56fabec45c.webp",
      "title": "Ficha de escandallo",
      "alt": "Ficha de escandallo. El coste de una ración",
      "highlight": "El coste de una ración",
      "caption": "Revisa las cantidades y el coste por unidad antes de fijar el precio de carta."
    },
    {
      "src": "/images/productos-digitales/guia-food-cost-ingenieria-menu/muestras/03-05dcbcb747.webp",
      "title": "Ingeniería de menú",
      "alt": "Ingeniería de menú. ¿Qué platos merece la pena destacar?",
      "highlight": "¿Qué platos merece la pena destacar?",
      "caption": "Cruza el margen que deja cada plato con las unidades que vendes durante el servicio."
    }
  ],
  "guia-panaderia-obrador": [
    {
      "src": "/images/productos-digitales/guia-panaderia-obrador/muestras/01-6d5732ee9d.webp",
      "title": "Diseño del obrador",
      "alt": "Diseño del obrador. Del amasado al horno",
      "highlight": "Del amasado al horno",
      "caption": "Revisa la distribución de los puestos antes de cerrar la lista de maquinaria."
    },
    {
      "src": "/images/productos-digitales/guia-panaderia-obrador/muestras/02-2f33a6ab7e.webp",
      "title": "Masa madre",
      "alt": "Masa madre. La fermentación marca el horario",
      "highlight": "La fermentación marca el horario",
      "caption": "Organiza los tiempos de trabajo para llegar con el pan listo a la primera venta."
    },
    {
      "src": "/images/productos-digitales/guia-panaderia-obrador/muestras/03-94bc427dd7.webp",
      "title": "Escandallo",
      "alt": "Escandallo. El precio de cada pieza",
      "highlight": "El precio de cada pieza",
      "caption": "Relaciona los costes de producción con las unidades que salen de una hornada."
    }
  ],
  "guia-pasteleria-obrador": [
    {
      "src": "/images/productos-digitales/guia-pasteleria-obrador/muestras/01-c613f4dd14.webp",
      "title": "Carta de apertura",
      "alt": "Carta de apertura. La primera vitrina",
      "highlight": "La primera vitrina",
      "caption": "Decide qué referencias producir a diario y cómo aprovechar una misma base en varias elaboraciones."
    },
    {
      "src": "/images/productos-digitales/guia-pasteleria-obrador/muestras/02-be17fd0dd5.webp",
      "title": "Interior del obrador",
      "alt": "Interior del obrador. El recorrido de una elaboración",
      "highlight": "El recorrido de una elaboración",
      "caption": "Piensa dónde colocar las zonas de trabajo para pasar del frío al horno y al acabado."
    },
    {
      "src": "/images/productos-digitales/guia-pasteleria-obrador/muestras/03-352913f6f3.webp",
      "title": "Escandallos",
      "alt": "Escandallos. De una receta a su precio de venta",
      "highlight": "De una receta a su precio de venta",
      "caption": "Comprueba cuánto cuesta producir cada unidad antes de fijar el precio de vitrina."
    }
  ],
  "guia-restaurante-casual": [
    {
      "src": "/images/productos-digitales/guia-restaurante-casual/muestras/01-14a20f6e8f.webp",
      "title": "Servicio de mediodía",
      "alt": "Extracto de la guía de restaurante casual sobre rotación de mesas y venta a domicilio.",
      "highlight": "¿Qué aporta el turno de comidas?",
      "caption": "Mide cuánto dura cada mesa y calcula aparte lo que deja el reparto después de comisiones y envases."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-casual/muestras/02-a4fc69ffbb.webp",
      "title": "Gasto por cliente",
      "alt": "Calculadora de gasto medio con entrante, principal, postre, bebida y café.",
      "highlight": "¿Cuántos clientes piden postre?",
      "caption": "El ejemplo combina el precio de cada plato y bebida con el porcentaje de clientes que los pide."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-casual/muestras/03-7e4de25002.webp",
      "title": "Apertura del local",
      "alt": "Calculadora de inversión de un restaurante casual con importes para obra, instalaciones y cocina.",
      "highlight": "¿Cuánto cuesta montar la cocina?",
      "caption": "Compara el presupuesto del horno, la plancha y la freidora con el de la obra y la climatización."
    }
  ],
  "guia-restaurante-gastronomico": [
    {
      "src": "/images/productos-digitales/guia-restaurante-gastronomico/muestras/01-84fb568ce7.webp",
      "title": "Capacidad de sala",
      "alt": "Extracto de la guía gastronómica sobre la posibilidad de servir otro turno y la capacidad de cocina.",
      "highlight": "¿Cabe otro turno?",
      "caption": "Revisa la duración del menú, el servicio de bebidas y el ritmo de cocina antes de sumar una mesa."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-gastronomico/muestras/02-9a0e5f2753.webp",
      "title": "Menús y maridajes",
      "alt": "Simulador de gasto medio con menú largo, menú corto, carta, maridaje y vino por copas.",
      "highlight": "¿Menú largo, corto o carta?",
      "caption": "Compara tres combinaciones de precios y preferencias, incluida la proporción de clientes que pide maridaje."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-gastronomico/muestras/03-b492516cc3.webp",
      "title": "Cocina y reforma",
      "alt": "Hoja de inversión de un restaurante gastronómico con presupuestos separados para cocina, obra e instalaciones.",
      "highlight": "¿Dónde va la inversión?",
      "caption": "El ejemplo separa obra, instalaciones, cocina caliente, cocina fría y obrador para presupuestar cada zona."
    }
  ],
  "guia-restaurante-japones": [
    {
      "src": "/images/productos-digitales/guia-restaurante-japones/muestras/01-34b6af582f.webp",
      "title": "Modelos de negocio",
      "alt": "Modelos de negocio. ¿Ramen, izakaya u omakase?",
      "highlight": "¿Ramen, izakaya u omakase?",
      "caption": "Compara la forma de atender a los clientes y el espacio necesario en cada formato."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-japones/muestras/02-bbf89d949a.webp",
      "title": "Diseño de cocina",
      "alt": "Diseño de cocina. La barra y la partida caliente",
      "highlight": "La barra y la partida caliente",
      "caption": "Revisa las zonas de preparación antes de decidir cómo repartir los metros de cocina."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-japones/muestras/03-9df01e241e.webp",
      "title": "Carta de bebidas",
      "alt": "Carta de bebidas. Entre 30 y 50 referencias",
      "highlight": "Entre 30 y 50 referencias",
      "caption": "Explora la selección de sake y whisky japonés que propone la guía para la barra."
    }
  ],
  "guia-restaurante-mexicano": [
    {
      "src": "/images/productos-digitales/guia-restaurante-mexicano/muestras/01-3237b69db5.webp",
      "title": "Modelos de negocio",
      "alt": "Modelos de negocio. Taquería o cantina",
      "highlight": "Taquería o cantina",
      "caption": "Compara el tipo de servicio que exige cada concepto antes de elegir local."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-mexicano/muestras/02-8a2b73dc4b.webp",
      "title": "Equipamiento",
      "alt": "Equipamiento. Qué se prepara en casa",
      "highlight": "Qué se prepara en casa",
      "caption": "Revisa las herramientas necesarias para el trabajo diario de la cocina mexicana."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-mexicano/muestras/03-96b5da7596.webp",
      "title": "Tequilas y mezcales",
      "alt": "Tequilas y mezcales. Una barra de 30 a 50 referencias",
      "highlight": "Una barra de 30 a 50 referencias",
      "caption": "Estudia cómo construir el surtido de destilados que acompañará a la carta."
    }
  ],
  "guia-restaurante-nikkei": [
    {
      "src": "/images/productos-digitales/guia-restaurante-nikkei/muestras/01-28c3a603fa.webp",
      "title": "Diseño de cocina",
      "alt": "Diseño de cocina. Cómo se organiza una cocina nikkei",
      "highlight": "Cómo se organiza una cocina nikkei",
      "caption": "Revisa las estaciones de trabajo para preparar y servir platos fríos y calientes."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-nikkei/muestras/02-3ae63532db.webp",
      "title": "Carta de bebidas",
      "alt": "Carta de bebidas. Pisco, sake y coctelería",
      "highlight": "Pisco, sake y coctelería",
      "caption": "Consulta la propuesta de 40 a 60 referencias antes de calcular el primer pedido de barra."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-nikkei/muestras/03-e3af757105.webp",
      "title": "Diseño de carta",
      "alt": "Diseño de carta. Del tiradito al chaufa",
      "highlight": "Del tiradito al chaufa",
      "caption": "Compara los papeles que pueden desempeñar estas familias de platos en la carta."
    }
  ],
  "guia-restaurante-peruano": [
    {
      "src": "/images/productos-digitales/guia-restaurante-peruano/muestras/01-328ff2447c.webp",
      "title": "Modelos de negocio",
      "alt": "Modelos de negocio. Cevichería o cocina criolla",
      "highlight": "Cevichería o cocina criolla",
      "caption": "Contrasta los formatos de servicio y piensa cuál encaja con la clientela de tu zona."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-peruano/muestras/02-c9a0ab63c6.webp",
      "title": "Equipamiento",
      "alt": "Equipamiento. El trabajo de cada partida",
      "highlight": "El trabajo de cada partida",
      "caption": "Revisa qué utensilios necesita la cocina antes de comprometer la inversión."
    },
    {
      "src": "/images/productos-digitales/guia-restaurante-peruano/muestras/03-2522ccefed.webp",
      "title": "Barra de piscos",
      "alt": "Barra de piscos. Una selección de 20 a 30 referencias",
      "highlight": "Una selección de 20 a 30 referencias",
      "caption": "Explora el surtido de la guía y decide qué botellas tendrán salida en tu barra."
    }
  ],
  "haccp-templates": [
    {
      "src": "/images/productos-digitales/haccp-templates/muestras/01-06b6de7298.webp",
      "title": "Cooler temperature log",
      "alt": "Cooler temperature log. Wednesday morning hits 44 °F",
      "highlight": "Wednesday morning hits 44 °F",
      "caption": "The morning team records incident INC-001. The evening reading is back down to 38 °F."
    },
    {
      "src": "/images/productos-digitales/haccp-templates/muestras/02-d59d14a725.webp",
      "title": "Receiving log",
      "alt": "Receiving log. Frozen peas arrive at 7 °F",
      "highlight": "Frozen peas arrive at 7 °F",
      "caption": "The receiving team logs the temperature, identifies the lot and records the return to the supplier."
    },
    {
      "src": "/images/productos-digitales/haccp-templates/muestras/03-4cd0146d3b.webp",
      "title": "Fryer oil checks",
      "alt": "Fryer oil checks. Two fryers, two decisions",
      "highlight": "Two fryers, two decisions",
      "caption": "Staff flag the first fryer for a follow-up at 21% TPM. The second gets an oil change and a clean at 26%."
    }
  ],
  "hotel-checklist-templates": [
    {
      "src": "/images/productos-digitales/hotel-checklist-templates/muestras/01-b7ed6cdb15.webp",
      "title": "Lunch buffet",
      "alt": "Hotel buffet checklist showing salad trays and cold appetizer platters.",
      "highlight": "Six trays of salads",
      "caption": "Track the salad and cold appetizer stations and see what still needs to be set up for lunch."
    },
    {
      "src": "/images/productos-digitales/hotel-checklist-templates/muestras/02-652449b4a6.webp",
      "title": "Pool bar",
      "alt": "Pool bar setup with stock counts and a payment terminal reminder.",
      "highlight": "Opening by the pool",
      "caption": "Check drinks and ice, put out menus and flag the portable register for charging."
    },
    {
      "src": "/images/productos-digitales/hotel-checklist-templates/muestras/03-1ddbdd6a10.webp",
      "title": "Checkout cleaning",
      "alt": "Hotel room turnover with two linen sets and a lost property check.",
      "highlight": "Between hotel stays",
      "caption": "Follow the room attendant through linen removal, lost property checks and trash collection."
    }
  ],
  "how-to-open-a-pastry-shop": [
    {
      "src": "/images/productos-digitales/how-to-open-a-pastry-shop/muestras/01-297e805c89.webp",
      "title": "Opening menu",
      "alt": "Opening menu. Thirty items for the first display",
      "highlight": "Thirty items for the first display",
      "caption": "Look at how the opening assortment fits the production time you have each morning."
    },
    {
      "src": "/images/productos-digitales/how-to-open-a-pastry-shop/muestras/02-16f8510b33.webp",
      "title": "Kitchen layout",
      "alt": "Kitchen layout. Cold storage, ovens and finishing",
      "highlight": "Cold storage, ovens and finishing",
      "caption": "Follow a batch through the kitchen before deciding where to put each workstation."
    },
    {
      "src": "/images/productos-digitales/how-to-open-a-pastry-shop/muestras/03-c0b719cc43.webp",
      "title": "Equipment",
      "alt": "Equipment. What can wait until sales grow?",
      "highlight": "What can wait until sales grow?",
      "caption": "Compare the equipment you need at opening with items you could lease or buy later."
    }
  ],
  "ice-cream-shop-business-plan": [
    {
      "src": "/images/productos-digitales/ice-cream-shop-business-plan/muestras/01-4dda38fa31.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 165 customers per day",
      "highlight": "165 customers per day",
      "caption": "The worked example uses 310 operating days per year and an average of $7.50 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/ice-cream-shop-business-plan/muestras/02-4f29d62081.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $9,000 in the opening budget",
      "highlight": "$9,000 in the opening budget",
      "caption": "Architect, MEP drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/ice-cream-shop-business-plan/muestras/03-b71d04f4ad.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $383,625 in first-year sales",
      "highlight": "$383,625 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "ice-cream-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/ice-cream-shop-checklist-templates/muestras/01-49a07ac730.webp",
      "title": "Batch freezing",
      "alt": "Batch freezer checklist with vanilla mix and batch number 12.",
      "highlight": "One batch of vanilla",
      "caption": "Check the aged mix and record the batch before setting the freezer and preparing the pans."
    },
    {
      "src": "/images/productos-digitales/ice-cream-shop-checklist-templates/muestras/02-1c2fd0c8e5.webp",
      "title": "Counter opening",
      "alt": "Ice cream counter duties with 16 flavors, toppings and a register check.",
      "highlight": "16 flavors on display",
      "caption": "Review the dipping cabinet, set out three sauces and test the register before checking the flavor list."
    },
    {
      "src": "/images/productos-digitales/ice-cream-shop-checklist-templates/muestras/03-751bc0cb86.webp",
      "title": "Peak season",
      "alt": "Peak season staffing sheet with 20 flavors and three production batches.",
      "highlight": "A 20-flavor menu",
      "caption": "Plan for two new hires and check production capacity before extending opening hours."
    }
  ],
  "kit-escandallos": [
    {
      "src": "/images/productos-digitales/kit-escandallos/muestras/01-31dd6f9d50.webp",
      "title": "Escandallo de solomillo",
      "alt": "Escandallo de solomillo. 200 g netos por plato",
      "highlight": "200 g netos por plato",
      "caption": "Mira cómo cambia la cantidad que necesitas comprar al descontar la merma del solomillo."
    },
    {
      "src": "/images/productos-digitales/kit-escandallos/muestras/02-9a6c60c682.webp",
      "title": "Coste de un gin tonic",
      "alt": "Coste de un gin tonic. 1,43 € de ginebra por copa",
      "highlight": "1,43 € de ginebra por copa",
      "caption": "La receta usa 5 cl. La ficha aplica el coste por litro y la merma para calcular el coste de la medida."
    },
    {
      "src": "/images/productos-digitales/kit-escandallos/muestras/03-cc05d7affd.webp",
      "title": "Tarta de chocolate",
      "alt": "Tarta de chocolate. Una receta para 12 raciones",
      "highlight": "Una receta para 12 raciones",
      "caption": "El escandallo combina chocolate al 70 %, mantequilla y el resto de ingredientes de la tarta."
    },
    {
      "src": "/images/productos-digitales/kit-escandallos/muestras/04-cddc7d2d8f.webp",
      "title": "Control mensual",
      "alt": "Control mensual. Febrero llega al 36,7 %",
      "highlight": "Febrero llega al 36,7 %",
      "caption": "El objetivo era el 30 %. Compara compras, existencias y ventas para saber en qué mes se desvió el coste."
    }
  ],
  "kit-gestion-personal": [
    {
      "src": "/images/productos-digitales/kit-gestion-personal/muestras/01-c808fe5b30.webp",
      "title": "Registro de horas",
      "alt": "Registro de horas. Una hora más en el turno de Sam",
      "highlight": "Una hora más en el turno de Sam",
      "caption": "Con la pausa de media hora, el turno de 10 a 19.30 suma nueve horas trabajadas. La hoja las compara con las ocho previstas."
    },
    {
      "src": "/images/productos-digitales/kit-gestion-personal/muestras/02-dfb81b98f6.webp",
      "title": "Códigos de turno",
      "alt": "Códigos de turno. Un turno partido con cuatro horas de pausa",
      "highlight": "Un turno partido con cuatro horas de pausa",
      "caption": "La tabla de turnos reúne los horarios de mañana, tarde, noche y servicio partido que usará el cuadrante."
    },
    {
      "src": "/images/productos-digitales/kit-gestion-personal/muestras/03-9ca181b45a.webp",
      "title": "Incorporación al equipo",
      "alt": "Incorporación al equipo. Sam empieza en cocina el 8 de febrero",
      "highlight": "Sam empieza en cocina el 8 de febrero",
      "caption": "Reparte la documentación de alta entre los responsables y comprueba qué falta antes de la incorporación."
    }
  ],
  "kit-inventario": [
    {
      "src": "/images/productos-digitales/kit-inventario/muestras/01-5f823b01f0.webp",
      "title": "Existencias de cocina",
      "alt": "Existencias de cocina. Quedan 4 kg de pollo",
      "highlight": "Quedan 4 kg de pollo",
      "caption": "El recuento cae por debajo del mínimo de 8 kg. La hoja propone pedir 16 kg para volver al máximo de 20."
    },
    {
      "src": "/images/productos-digitales/kit-inventario/muestras/02-088f587ce2.webp",
      "title": "Registro de mermas",
      "alt": "Registro de mermas. 38,40 € en un solo error",
      "highlight": "38,40 € en un solo error",
      "caption": "La partida anota la pérdida de 1,2 kg de solomillo, quién la revisa y qué medida se tomará en el siguiente despiece."
    },
    {
      "src": "/images/productos-digitales/kit-inventario/muestras/03-3f802f2dbe.webp",
      "title": "Inventario de barra",
      "alt": "Inventario de barra. Hay que pedir 12 kg de café",
      "highlight": "Hay que pedir 12 kg de café",
      "caption": "Con 3 kg disponibles y un máximo de 15, el pedido se calcula directamente a partir del recuento."
    }
  ],
  "kit-plan-financiero": [
    {
      "src": "/images/productos-digitales/kit-plan-financiero/muestras/01-1b537fb27c.webp",
      "title": "Presupuesto y ventas",
      "alt": "Presupuesto y ventas. 2.250 € por encima del plan",
      "highlight": "2.250 € por encima del plan",
      "caption": "La sala supera la previsión de enero. Al comparar cada canal, también se ve dónde se ha vendido menos."
    },
    {
      "src": "/images/productos-digitales/kit-plan-financiero/muestras/02-21d323456e.webp",
      "title": "Presupuesto de obra",
      "alt": "Presupuesto de obra. La albañilería se sale del presupuesto",
      "highlight": "La albañilería se sale del presupuesto",
      "caption": "El coste real sube de 13.400 a 14.500 €. La desviación se puede revisar por partida."
    },
    {
      "src": "/images/productos-digitales/kit-plan-financiero/muestras/03-c4c2232d43.webp",
      "title": "Punto de equilibrio",
      "alt": "Punto de equilibrio. 3.000 € de alquiler cada mes",
      "highlight": "3.000 € de alquiler cada mes",
      "caption": "Desglosa personal, seguros y suministros antes de calcular las ventas necesarias para cubrir los gastos fijos."
    }
  ],
  "kit-tareas": [
    {
      "src": "/images/productos-digitales/kit-tareas/muestras/01-4e59f185c0.webp",
      "title": "Partida de calientes",
      "alt": "Tareas de cocina con horas, responsables y cuatro preparaciones marcadas en verde.",
      "highlight": "De la plancha a las guarniciones",
      "caption": "El jefe de partida firma los fondos y el cocinero prepara las guarniciones. Falta revisar el aceite."
    },
    {
      "src": "/images/productos-digitales/kit-tareas/muestras/02-03969238d4.webp",
      "title": "Apertura de sala",
      "alt": "Lista de apertura del comedor con el montaje de mesas y los menús ya firmados.",
      "highlight": "La primera mesa del día",
      "caption": "Reparte el montaje de las mesas, la limpieza y la colocación de las cartas antes de abrir el comedor."
    },
    {
      "src": "/images/productos-digitales/kit-tareas/muestras/03-922e53367f.webp",
      "title": "Temporada de terraza",
      "alt": "Calendario de apertura de terraza con plazos y firmas del equipo.",
      "highlight": "Un mes antes de abrir",
      "caption": "Consulta con qué antelación revisar el permiso municipal, el mobiliario y las sombrillas."
    }
  ],
  "kit-tareas-asador": [
    {
      "src": "/images/productos-digitales/kit-tareas-asador/muestras/01-2de74fda37.webp",
      "title": "Horno Josper",
      "alt": "Lista de encendido del horno con tareas del parrillero y del ayudante.",
      "highlight": "El primer encendido del día",
      "caption": "Sigue la revisión del horno, la retirada de cenizas y el pesaje del carbón antes del encendido."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-asador/muestras/02-65a3109b4b.webp",
      "title": "Pescado a la parrilla",
      "alt": "Hoja de preparación de pescados para la parrilla con horas y firmas por tarea.",
      "highlight": "De la selección a las brasas",
      "caption": "Comprueba quién revisa el pescado del día y quién deja las piezas listas para cocinar."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-asador/muestras/03-00755fa8a0.webp",
      "title": "Turno del parrillero",
      "alt": "Tareas del parrillero con los controles de temperatura y las piezas de carne.",
      "highlight": "Cada pieza a su hora",
      "caption": "Consulta el orden de trabajo desde el control de las brasas hasta la preparación de los cortes."
    }
  ],
  "kit-tareas-bar": [
    {
      "src": "/images/productos-digitales/kit-tareas-bar/muestras/01-cb44231231.webp",
      "title": "Coctelería clásica",
      "alt": "Hoja de coctelería con revisión de botellas y mezclas antes del servicio.",
      "highlight": "La barra antes del primer pedido",
      "caption": "El equipo comprueba los destilados, prepara las mezclas y deja anotados los jarabes pendientes."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-bar/muestras/02-3574fb6ea4.webp",
      "title": "Auxiliar de barra",
      "alt": "Lista diaria del auxiliar con tareas de reposición y recogida de copas.",
      "highlight": "Hielo y copas en plena hora punta",
      "caption": "Asigna la reposición de hielo y sigue el recorrido de la cristalería desde las mesas hasta el lavado."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-bar/muestras/03-96295178ee.webp",
      "title": "Noche de cócteles",
      "alt": "Plan de una noche de cócteles con tareas previas y plazos de 24 y 48 horas.",
      "highlight": "Dos días para la cata",
      "caption": "Reparte el diseño de la carta, los pedidos extra y la preparación de jarabes entre el jefe de barra y el encargado."
    }
  ],
  "kit-tareas-cafeteria": [
    {
      "src": "/images/productos-digitales/kit-tareas-cafeteria/muestras/01-1ad33781aa.webp",
      "title": "Apertura de cafetería",
      "alt": "Lista de puesta en marcha de la cafetera con horario y tareas completadas.",
      "highlight": "El primer espresso de la mañana",
      "caption": "El barista enciende la cafetera a las 6:45 y comprueba la molienda y la presión antes de abrir."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-cafeteria/muestras/02-bc7cb14906.webp",
      "title": "Pastelería de vitrina",
      "alt": "Tareas de pastelería con horarios de horneado y decoración.",
      "highlight": "Del horno al mostrador",
      "caption": "Organiza la hornada de bollería, las tartas y los acabados que necesita la vitrina del día."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-cafeteria/muestras/03-85122a672a.webp",
      "title": "Brunch del domingo",
      "alt": "Lista de preparación del brunch con reservas, pedidos y tareas del sábado.",
      "highlight": "Las reservas se revisan el sábado",
      "caption": "Prepara la carta y los pedidos extra con las reservas del domingo a la vista."
    }
  ],
  "kit-tareas-catering": [
    {
      "src": "/images/productos-digitales/kit-tareas-catering/muestras/01-e3995146c5.webp",
      "title": "Producción para eventos",
      "alt": "Ficha de producción de catering con 80 cubiertos y compra por proveedor.",
      "highlight": "Un servicio de 80 cubiertos",
      "caption": "Con el menú confirmado, el equipo organiza la compra entre cuatro proveedores y detecta que falta fruta."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-catering/muestras/02-46c91ec07b.webp",
      "title": "Transporte de catering",
      "alt": "Control de transporte con horas de revisión y una sonda pendiente.",
      "highlight": "La última revisión antes de cargar",
      "caption": "Comprueba qué vehículo sale, quién revisó la refrigeración y qué queda por añadir al equipo de emergencia."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-catering/muestras/03-851153fb8d.webp",
      "title": "Banquete de boda",
      "alt": "Lista previa a una boda con número de comensales, mesas y menús infantiles.",
      "highlight": "96 invitados en 12 mesas",
      "caption": "Confirma los seis menús infantiles y revisa las necesidades de los invitados antes de cerrar el horario."
    }
  ],
  "kit-tareas-chef-privado": [
    {
      "src": "/images/productos-digitales/kit-tareas-chef-privado/muestras/01-28b9c74f3c.webp",
      "title": "Menú de chef privado",
      "alt": "Propuesta de cena privada para ocho con aperitivo y revisión de preferencias.",
      "highlight": "Una cena para ocho",
      "caption": "El chef revisa las preferencias del grupo, elige gazpacho para abrir la cena y deja pendiente el entrante."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-chef-privado/muestras/02-221b2e0470.webp",
      "title": "APPCC en ruta",
      "alt": "Registro de temperatura del chef privado con tres lecturas de ejemplo.",
      "highlight": "De la salida a la cocina del cliente",
      "caption": "Registra las lecturas de la nevera portátil, el producto frío y el frigorífico del destino con la hora de cada control."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-chef-privado/muestras/03-99c38991de.webp",
      "title": "Después de la cena",
      "alt": "Seguimiento del servicio de chef privado con tareas realizadas y comentarios pendientes.",
      "highlight": "Las primeras 24 horas",
      "caption": "Anota el agradecimiento, la respuesta del cliente y el envío de fotografías con permiso."
    }
  ],
  "kit-tareas-chocolateria": [
    {
      "src": "/images/productos-digitales/kit-tareas-chocolateria/muestras/01-eb8efb271b.webp",
      "title": "Templado de chocolate",
      "alt": "Control de existencias con 6 kg de cobertura negra, 4 kg con leche y 2 kg blanca.",
      "highlight": "Tres coberturas en el obrador",
      "caption": "Revisa los kilos de chocolate negro, con leche y blanco antes de pesar la producción del día."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-chocolateria/muestras/02-f589ef0f84.webp",
      "title": "Producción de bombones",
      "alt": "Tareas del chocolatero con lote, peso y cantidad de bombones.",
      "highlight": "Una tanda de 96 unidades",
      "caption": "Relaciona la orden del día con el pesaje, el templado de la cobertura y la elaboración de los bombones."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-chocolateria/muestras/03-e8429ce717.webp",
      "title": "Campaña de Navidad",
      "alt": "Plan de Navidad del obrador con ocho referencias, 80 cajas y dos turnos.",
      "highlight": "Ocho referencias para regalar",
      "caption": "Prepara el catálogo, calcula el pedido de cajas y organiza los turnos antes de lanzar la preventa."
    }
  ],
  "kit-tareas-dark-kitchen": [
    {
      "src": "/images/productos-digitales/kit-tareas-dark-kitchen/muestras/01-88b8a93c71.webp",
      "title": "Preparación de pedidos",
      "alt": "Lista de empaquetado con envases por marca e impresora de etiquetas.",
      "highlight": "Cada marca con su envase",
      "caption": "Monta la mesa de expedición y comprueba la impresora y los precintos antes de recibir pedidos."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-dark-kitchen/muestras/02-89c447aed4.webp",
      "title": "Gestión de plataformas",
      "alt": "Hoja de apertura de las plataformas de reparto con tareas y firmas.",
      "highlight": "Antes de activar los pedidos",
      "caption": "El encargado revisa las tabletas, los menús publicados y las promociones de cada marca."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-dark-kitchen/muestras/03-ef894b182d.webp",
      "title": "Pico de pedidos",
      "alt": "Lista de preparación del jueves para el pico de reparto de viernes y sábado.",
      "highlight": "El viernes se prepara el jueves",
      "caption": "Calcula los pedidos extra de ingredientes y envases y confirma el refuerzo del equipo para el fin de semana."
    }
  ],
  "kit-tareas-food-truck": [
    {
      "src": "/images/productos-digitales/kit-tareas-food-truck/muestras/01-5dac2c8264.webp",
      "title": "Montaje del food truck",
      "alt": "Hoja de montaje en el puesto 12 con responsables y minutos por tarea.",
      "highlight": "Llegada al puesto 12",
      "caption": "Consulta quién nivela el vehículo, quién conecta la toma eléctrica y cuánto tiempo lleva montar el puesto."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-food-truck/muestras/02-b871d463b7.webp",
      "title": "Turno del cocinero",
      "alt": "Tareas del cocinero del food truck con un tiempo de espera de cuatro minutos.",
      "highlight": "De la preparación al último pedido",
      "caption": "Comprueba la preparación del menú, el control de calidad y el tiempo de espera del cliente durante el servicio."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-food-truck/muestras/03-99b9460703.webp",
      "title": "Permisos y eventos",
      "alt": "Registro de permisos del food truck con antelación, responsable y notas.",
      "highlight": "La documentación del próximo destino",
      "caption": "Ordena las licencias y las pólizas por plazo y deja constancia de los documentos revisados."
    }
  ],
  "kit-tareas-hamburgueseria": [
    {
      "src": "/images/productos-digitales/kit-tareas-hamburgueseria/muestras/01-a3e672e26f.webp",
      "title": "Estación de plancha",
      "alt": "Hoja de la plancha con tiempos de preparación y firmas del equipo de cocina.",
      "highlight": "El primer pedido de la parrilla",
      "caption": "Organiza el precalentamiento, comprueba la carne disponible y prepara la prensa para las hamburguesas."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-hamburgueseria/muestras/02-bae76fb89c.webp",
      "title": "Línea de montaje",
      "alt": "Tareas del cocinero de montaje con ingredientes, salsas y queso.",
      "highlight": "Todo al alcance del cocinero",
      "caption": "Comprueba qué ingredientes, salsas y quesos están listos antes de ordenar la línea."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-hamburgueseria/muestras/03-f970c5d997.webp",
      "title": "Semana de hamburguesas",
      "alt": "Calendario de hamburguesas especiales con plazos de compra y preparación.",
      "highlight": "Una carta por tiempo limitado",
      "caption": "Planifica las recetas especiales, el pedido de ingredientes y la formación del equipo."
    }
  ],
  "kit-tareas-heladeria": [
    {
      "src": "/images/productos-digitales/kit-tareas-heladeria/muestras/01-91a1c950ca.webp",
      "title": "Mantecación",
      "alt": "Hoja de mantecación con lote de vainilla y cubetas pendientes.",
      "highlight": "Una tanda de vainilla",
      "caption": "Comprueba la maduración de la mezcla y registra el lote antes de programar la mantecadora."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-heladeria/muestras/02-04344414c8.webp",
      "title": "Apertura del mostrador",
      "alt": "Tareas de inicio de turno de heladería con vitrina, complementos y caja.",
      "highlight": "16 sabores en vitrina",
      "caption": "El equipo revisa la presentación, coloca tres salsas y comprueba la caja antes de repasar la carta."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-heladeria/muestras/03-d6d6b33199.webp",
      "title": "Temporada alta",
      "alt": "Plan de temporada alta con 20 sabores, refuerzos y tandas de producción.",
      "highlight": "Una carta de 20 sabores",
      "caption": "Planifica dos refuerzos para el equipo y revisa la capacidad de producción antes de ampliar el horario."
    }
  ],
  "kit-tareas-hotel": [
    {
      "src": "/images/productos-digitales/kit-tareas-hotel/muestras/01-b1cc214610.webp",
      "title": "Bufé de almuerzo",
      "alt": "Montaje del bufé de hotel con bandejas de ensaladas y fuentes de entrantes.",
      "highlight": "Seis bandejas de ensaladas",
      "caption": "Sigue la preparación de los platos fríos y comprueba qué estación necesita todavía el equipo de sala."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-hotel/muestras/02-db8a59558b.webp",
      "title": "Bar de piscina",
      "alt": "Lista de apertura del bar de piscina con existencias y terminal de pago.",
      "highlight": "La apertura junto a la piscina",
      "caption": "Revisa las bebidas y el hielo, distribuye las cartas y anota si falta cargar el terminal de pago."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-hotel/muestras/03-a0d752c9ed.webp",
      "title": "Salida de huéspedes",
      "alt": "Hoja de limpieza de salida con dos juegos de cama y revisión de objetos.",
      "highlight": "Una habitación entre dos estancias",
      "caption": "El equipo de pisos registra la retirada de ropa de cama y comprueba si quedan objetos olvidados."
    }
  ],
  "kit-tareas-marisqueria": [
    {
      "src": "/images/productos-digitales/kit-tareas-marisqueria/muestras/01-62c4437208.webp",
      "title": "Control del vivero",
      "alt": "Registro de un vivero de bogavantes con valores de ejemplo y revisión del filtro.",
      "highlight": "Cuatro lecturas del tanque",
      "caption": "Registra la temperatura, el oxígeno disuelto, la salinidad y el pH del agua en la misma hoja."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-marisqueria/muestras/02-5b3a34875c.webp",
      "title": "Expositor de marisco",
      "alt": "Lista del mostrador de marisco con bandejas, cantidades y responsables.",
      "highlight": "Cada especie en su bandeja",
      "caption": "Organiza la base de hielo y el reparto de crustáceos, bivalvos y cefalópodos en el expositor."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-marisqueria/muestras/03-7f71ed487a.webp",
      "title": "Apertura de marisquería",
      "alt": "Control de apertura con la revisión de los filtros del vivero y el registro de bajas.",
      "highlight": "Del vivero al hielo",
      "caption": "El equipo comprueba la oxigenación y el estado del marisco vivo antes de preparar el expositor."
    }
  ],
  "kit-tareas-panaderia": [
    {
      "src": "/images/productos-digitales/kit-tareas-panaderia/muestras/01-1415a193a3.webp",
      "title": "Masa madre",
      "alt": "Registro de masa madre con refresco 1:1:1, pH 4,0 y temperatura de 25 °C.",
      "highlight": "El refresco de cada mañana",
      "caption": "Anota la proporción del refresco y compara el pH, la temperatura y la prueba de flotación antes de amasar."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-panaderia/muestras/02-b529260b3e.webp",
      "title": "Mostrador de panadería",
      "alt": "Lista del mostrador con panes por tipo y recuento de piezas de bollería.",
      "highlight": "Ocho variedades en el expositor",
      "caption": "Revisa las etiquetas y deja anotadas las cantidades de bollería dulce y salada que salen a la venta."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-panaderia/muestras/03-89145e06c1.webp",
      "title": "Turno de madrugada",
      "alt": "Tareas del obrador de madrugada con responsables y horas de inicio.",
      "highlight": "La primera hornada",
      "caption": "Sigue el encendido de los hornos, la revisión de la masa madre y el pesaje de los ingredientes."
    }
  ],
  "kit-tareas-pasteleria": [
    {
      "src": "/images/productos-digitales/kit-tareas-pasteleria/muestras/01-59199997af.webp",
      "title": "Masas y fermentación",
      "alt": "Hoja de bollería con parámetros de fermentación y tareas del pastelero.",
      "highlight": "Una tanda de croissants",
      "caption": "Compara el estado de la masa madre, el pesaje y el amasado con el objetivo que figura en cada fila."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-pasteleria/muestras/02-0204e8f01e.webp",
      "title": "Jefe de pastelería",
      "alt": "Lista del jefe de pastelería con horarios de producción y firmas.",
      "highlight": "El reparto de la jornada",
      "caption": "Asigna la producción del día y comprueba las fermentaciones y las materias primas antes de supervisar la primera tanda."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-pasteleria/muestras/03-6eb5a57e43.webp",
      "title": "Todos los Santos",
      "alt": "Plan de campaña para huesos de santo, panellets y buñuelos.",
      "highlight": "Los dulces de octubre",
      "caption": "Elige la colección, adelanta el pedido de almendra y calcula cuántas piezas producir cada día."
    }
  ],
  "kit-tareas-pizzeria": [
    {
      "src": "/images/productos-digitales/kit-tareas-pizzeria/muestras/01-81b60d89b6.webp",
      "title": "Horno de pizzería",
      "alt": "Estación del pizzero con puesta en marcha del horno y preparación de las bases.",
      "highlight": "La primera pizza del turno",
      "caption": "Revisa la temperatura, atempera las bolas de masa y prepara la mesa de trabajo antes de abrir."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-pizzeria/muestras/02-ac41166705.webp",
      "title": "Reparto a domicilio",
      "alt": "Hoja de inicio del reparto con vehículo y bolsa marcados como revisados.",
      "highlight": "Antes de salir con el pedido",
      "caption": "El repartidor comprueba el vehículo y la bolsa térmica antes de revisar el cargador y el GPS."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-pizzeria/muestras/03-8deee41f76.webp",
      "title": "Noche de fútbol",
      "alt": "Preparación de una noche de reparto con pedidos extra y refuerzos.",
      "highlight": "Más pedidos a la misma hora",
      "caption": "Planifica la masa, la mozzarella, las cajas y el refuerzo de personal desde el día anterior al partido."
    }
  ],
  "kit-tareas-restaurante-creativo": [
    {
      "src": "/images/productos-digitales/kit-tareas-restaurante-creativo/muestras/01-560eaf9ee2.webp",
      "title": "Fondos y caldos",
      "alt": "Partida de elaboraciones largas con lotes y cantidades de cuatro preparaciones.",
      "highlight": "El menú empieza días antes",
      "caption": "Identifica los lotes de fondo oscuro y consomé y anota los litros de dashi y de glacé disponibles."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-restaurante-creativo/muestras/02-7b5f0dac86.webp",
      "title": "Turno del sumiller",
      "alt": "Hoja del sumiller con vinos, alternativa de maridaje y reunión de sala.",
      "highlight": "Siete pases y cinco vinos",
      "caption": "El sumiller revisa los cambios del menú, prepara una alternativa con kombucha y coordina el servicio con sala."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-restaurante-creativo/muestras/03-957b35e073.webp",
      "title": "Maridaje por pase",
      "alt": "Plan de maridaje con 40 ml de fino, 50 ml de cava y 50 ml de riesling.",
      "highlight": "Una bebida para cada plato",
      "caption": "Asigna un fino al primer bocado y un cava al aperitivo. Registra el volumen previsto para cada copa."
    }
  ],
  "kit-tareas-sushi-bar": [
    {
      "src": "/images/productos-digitales/kit-tareas-sushi-bar/muestras/01-52870dacd3.webp",
      "title": "Arroz de sushi",
      "alt": "Preparación del arroz de sushi con tareas firmadas y horarios del ayudante.",
      "highlight": "La primera tanda de arroz",
      "caption": "El ayudante registra el pesaje, el lavado y el reposo del arroz antes de completar la cocción."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-sushi-bar/muestras/02-5ddcde5a02.webp",
      "title": "Vitrina de sushi",
      "alt": "Montaje de la vitrina de sushi con limpieza, control y colocación del pescado.",
      "highlight": "La barra antes del servicio",
      "caption": "Revisa la limpieza y la temperatura de la vitrina antes de disponer los cortes de atún y salmón."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-sushi-bar/muestras/03-8f871d381c.webp",
      "title": "Turno del itamae",
      "alt": "Tareas del itamae con revisión de pescado, arroz y cortes.",
      "highlight": "Pescado, arroz y primeros cortes",
      "caption": "Consulta qué revisa el jefe de sushi antes de porcionar las piezas y montar la vitrina."
    }
  ],
  "kit-tareas-tapas-bar": [
    {
      "src": "/images/productos-digitales/kit-tareas-tapas-bar/muestras/01-9de6f3684c.webp",
      "title": "Tapas a la plancha",
      "alt": "Partida de plancha con 12 raciones, seis piezas de carne y limpieza de cierre pendiente.",
      "highlight": "De la apertura a las últimas raciones",
      "caption": "Sigue la puesta en marcha de la plancha, la salida de las raciones y el control del punto de la carne."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-tapas-bar/muestras/02-5ccc395cd6.webp",
      "title": "Cerveza de grifo",
      "alt": "Tareas de la barra de cerveza con frecuencia y notas de limpieza.",
      "highlight": "Tres grifos antes de abrir",
      "caption": "Revisa la presión, la purga y la limpieza y deja marcado cuándo hay que contar los barriles."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-tapas-bar/muestras/03-7a2ea55f39.webp",
      "title": "Apertura de barra",
      "alt": "Apertura del bar con cuatro bandejas, 24 montaditos y dos barriles.",
      "highlight": "Las primeras tapas de la mañana",
      "caption": "Anota las bandejas de pinchos, los montaditos y los barriles disponibles antes de preparar los vinos."
    }
  ],
  "kit-tareas-taqueria": [
    {
      "src": "/images/productos-digitales/kit-tareas-taqueria/muestras/01-581a670609.webp",
      "title": "Marinado del trompo",
      "alt": "Lista de marinado con tareas y horas de preparación de la carne al pastor.",
      "highlight": "El trabajo de la víspera",
      "caption": "Distribuye el pesaje, el registro de lotes y la revisión del recipiente entre el taquero y el encargado."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-taqueria/muestras/02-0f045bfa83.webp",
      "title": "Tortilla y comal",
      "alt": "Ajustes de tortilladora y preparación del comal con firmas del turno.",
      "highlight": "La primera tortilla del día",
      "caption": "Comprueba la calibración de la máquina y el ajuste del grosor antes de pesar una muestra."
    },
    {
      "src": "/images/productos-digitales/kit-tareas-taqueria/muestras/03-d2557c164e.webp",
      "title": "Mostrador y caja",
      "alt": "Tareas del mostrador de taquería sobre alérgenos y confirmación de comandas.",
      "highlight": "De la comanda a la cocina",
      "caption": "Revisa cómo recoge el equipo la información sobre alergias y cómo la comunica a cocina antes de confirmar el pedido."
    }
  ],
  "manual-chef-ejecutivo": [
    {
      "src": "/images/productos-digitales/manual-chef-ejecutivo/muestras/01-14371228d1.webp",
      "title": "Ficha de proceso",
      "alt": "Ficha de proceso. El mismo plato en dos turnos",
      "highlight": "El mismo plato en dos turnos",
      "caption": "Define qué necesita saber cada cocinero para repetir una elaboración en tu ausencia."
    },
    {
      "src": "/images/productos-digitales/manual-chef-ejecutivo/muestras/02-0fd321342d.webp",
      "title": "Planificación de producción",
      "alt": "Planificación de producción. Antes de que empiece el servicio",
      "highlight": "Antes de que empiece el servicio",
      "caption": "Relaciona las previsiones de venta con las tareas que recibe cada partida."
    },
    {
      "src": "/images/productos-digitales/manual-chef-ejecutivo/muestras/03-cc05ef955b.webp",
      "title": "El pase",
      "alt": "El pase. Quién da salida al plato",
      "highlight": "Quién da salida al plato",
      "caption": "Revisa cómo coordinar a la brigada cuando coinciden varias comandas."
    }
  ],
  "manual-manager-restaurante": [
    {
      "src": "/images/productos-digitales/manual-manager-restaurante/muestras/01-5e414319a3.webp",
      "title": "Cuadro de mando",
      "alt": "Cuadro de mando. Una semana de servicio",
      "highlight": "Una semana de servicio",
      "caption": "Elige qué cifras revisar con el equipo antes de preparar el siguiente turno."
    },
    {
      "src": "/images/productos-digitales/manual-manager-restaurante/muestras/02-9e5dedb4dd.webp",
      "title": "Apertura y cierre",
      "alt": "Apertura y cierre. La jornada del responsable",
      "highlight": "La jornada del responsable",
      "caption": "Sigue las decisiones que van desde la apertura del restaurante hasta el relevo."
    },
    {
      "src": "/images/productos-digitales/manual-manager-restaurante/muestras/03-ca2d6a093a.webp",
      "title": "Arqueo de caja",
      "alt": "Arqueo de caja. Cuando el cierre no cuadra",
      "highlight": "Cuando el cierre no cuadra",
      "caption": "Comprueba qué revisar en los tiques y cómo seguir el rastro de una diferencia de caja."
    }
  ],
  "mega-pack-tareas": [
    {
      "src": "/images/productos-digitales/mega-pack-tareas/muestras/01-dd61b764d8.webp",
      "title": "Cafetería · Barista",
      "alt": "Lista del barista con el encendido de la máquina y la preparación del café.",
      "highlight": "El primer café del turno",
      "caption": "Comprueba la cafetera, ajusta la molienda y revisa las existencias antes de preparar las jarras de leche."
    },
    {
      "src": "/images/productos-digitales/mega-pack-tareas/muestras/02-a7ca772672.webp",
      "title": "Hotel · Banquetes",
      "alt": "Ficha de banquete con 80 cubiertos, precio aprobado y condiciones firmadas.",
      "highlight": "Un evento para 80 personas",
      "caption": "Sigue los acuerdos del banquete desde el número de comensales hasta las condiciones de cancelación."
    },
    {
      "src": "/images/productos-digitales/mega-pack-tareas/muestras/03-20fe3c8d0d.webp",
      "title": "Pizzería · Montaje",
      "alt": "Estación de montaje de pizzas con turnos de preparación y firmas.",
      "highlight": "Cada ingrediente en su sitio",
      "caption": "El equipo prepara la línea de montaje con mozzarella, verduras y carnes antes del primer pedido."
    },
    {
      "src": "/images/productos-digitales/mega-pack-tareas/muestras/04-dd20d9fa87.webp",
      "title": "Bar · Bodega",
      "alt": "Control de blancos, rosados y tintos abiertos en la barra.",
      "highlight": "Los vinos que salen por copa",
      "caption": "Revisa las botellas abiertas y las existencias antes de actualizar la pizarra de vinos."
    },
    {
      "src": "/images/productos-digitales/mega-pack-tareas/muestras/05-14a1209046.webp",
      "title": "Restaurante · Cierre",
      "alt": "Tareas de cierre de cocina con etiquetado, conservación y mermas.",
      "highlight": "El último turno de cocina",
      "caption": "Comprueba el etiquetado y la rotación de los productos y deja pendiente el registro de mermas."
    }
  ],
  "mobile-bar-business-plan": [
    {
      "src": "/images/productos-digitales/mobile-bar-business-plan/muestras/01-d22fd59966.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 160 events per year",
      "highlight": "160 events per year",
      "caption": "The worked example uses 95 guests per event and an average of $14 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/mobile-bar-business-plan/muestras/02-a44ab31a10.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $9,000 in the opening budget",
      "highlight": "$9,000 in the opening budget",
      "caption": "Bar trailer, used. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/mobile-bar-business-plan/muestras/03-f0a1b4dbf3.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $212,800 in first-year sales",
      "highlight": "$212,800 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "paella-catering-business-plan": [
    {
      "src": "/images/productos-digitales/paella-catering-business-plan/muestras/01-512ecab161.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 135 events per year",
      "highlight": "135 events per year",
      "caption": "The worked example uses 58 guests per event and an average of $40 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/paella-catering-business-plan/muestras/02-42a13f142d.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $2,500 in the opening budget",
      "highlight": "$2,500 in the opening budget",
      "caption": "Paella burners & stands. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/paella-catering-business-plan/muestras/03-317c0ef56e.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $313,200 in first-year sales",
      "highlight": "$313,200 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "pastry-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/pastry-shop-checklist-templates/muestras/01-518f36e507.webp",
      "title": "Doughs and fermentation",
      "alt": "Pastry prep with fermentation targets, times and initials.",
      "highlight": "A batch of croissants",
      "caption": "Compare the starter, ingredients and mixing steps with the target beside each task."
    },
    {
      "src": "/images/productos-digitales/pastry-shop-checklist-templates/muestras/02-ec9a9487b9.webp",
      "title": "Head pastry chef",
      "alt": "Head pastry chef's opening duties with times and signatures.",
      "highlight": "Today's production plan",
      "caption": "Assign the work, check fermentation and review ingredients before supervising the first batches."
    },
    {
      "src": "/images/productos-digitales/pastry-shop-checklist-templates/muestras/03-4f2fdfd3d4.webp",
      "title": "Thanksgiving",
      "alt": "Thanksgiving menu checklist with pie selection and seasonal prep.",
      "highlight": "Planning the pie selection",
      "caption": "Set the holiday menu and organize ingredient orders and production for the busiest days."
    }
  ],
  "pizza-shop-business-plan": [
    {
      "src": "/images/productos-digitales/pizza-shop-business-plan/muestras/01-2bd4e0f482.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 62 covers per day",
      "highlight": "62 covers per day",
      "caption": "The worked example uses 300 operating days per year and an average of $36 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/pizza-shop-business-plan/muestras/02-79d40584da.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $14,000 in the opening budget",
      "highlight": "$14,000 in the opening budget",
      "caption": "Architect, MEP, hood & flue drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/pizza-shop-business-plan/muestras/03-9c51607e7d.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $669,600 in first-year sales",
      "highlight": "$669,600 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "pizza-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/pizza-shop-checklist-templates/muestras/01-d4f16e887d.webp",
      "title": "Pizza oven",
      "alt": "Pizza oven station with dough prep and assigned times.",
      "highlight": "Before the first pizza",
      "caption": "Check the oven, bring the dough balls to working temperature and set up the bench."
    },
    {
      "src": "/images/productos-digitales/pizza-shop-checklist-templates/muestras/02-56e751d2e4.webp",
      "title": "Delivery driver",
      "alt": "Delivery checklist with a vehicle check and an insulated bag inspection.",
      "highlight": "Before the first delivery",
      "caption": "The driver checks the car and insulated bag before testing the phone charger and navigation."
    },
    {
      "src": "/images/productos-digitales/pizza-shop-checklist-templates/muestras/03-53337274aa.webp",
      "title": "Game night",
      "alt": "Pizzeria game night prep with additional orders and staff.",
      "highlight": "More orders at kickoff",
      "caption": "Schedule extra dough, mozzarella, boxes and staffing before the game."
    }
  ],
  "plan-catering-tematico-eventos": [
    {
      "src": "/images/productos-digitales/plan-catering-tematico-eventos/muestras/01-e577a14d77.webp",
      "title": "Calendario de catering",
      "alt": "Extracto del plan de catering temático con datos del INE y criterios para comparar tipos de evento.",
      "highlight": "¿Qué servicios se repiten?",
      "caption": "Compara las propuestas aceptadas para empresas, bodas y fiestas privadas antes de reservar fechas."
    },
    {
      "src": "/images/productos-digitales/plan-catering-tematico-eventos/muestras/02-13efaed45b.webp",
      "title": "Escenarios de catering",
      "alt": "Proyección de ingresos y costes del catering para 60, 65 y 70 invitados por servicio.",
      "highlight": "65 invitados a 53 € por persona.",
      "caption": "La previsión central combina ese precio sin IVA con 130 eventos al año y separa comida, bebida y consumibles."
    },
    {
      "src": "/images/productos-digitales/plan-catering-tematico-eventos/muestras/03-a7a34dcb06.webp",
      "title": "Estaciones temáticas",
      "alt": "Calculadora de catering para una empresa con 80 asistentes, dos estaciones en directo y costes por invitado.",
      "highlight": "Un cóctel de empresa para 80.",
      "caption": "Revisa el coste de dos estaciones de cocina en directo y el mínimo de 60 invitados que se facturaría en este caso."
    }
  ],
  "plan-chef-privado-showcooking-eventos": [
    {
      "src": "/images/productos-digitales/plan-chef-privado-showcooking-eventos/muestras/01-811c002dc2.webp",
      "title": "Cenas a domicilio",
      "alt": "Extracto del plan de chef privado sobre la cocina disponible y el tiempo dedicado a cada encargo.",
      "highlight": "¿Cuánto tiempo lleva cada cena?",
      "caption": "Suma la compra, la preparación y el trayecto al servicio en casa del cliente para fijar un mínimo de comensales."
    },
    {
      "src": "/images/productos-digitales/plan-chef-privado-showcooking-eventos/muestras/02-b3994bd3c5.webp",
      "title": "Precio por comensal",
      "alt": "Excel del chef privado con precio total de 625,80 € sin IVA y 78,23 € por persona.",
      "highlight": "Una cena privada para ocho.",
      "caption": "La calculadora suma 595,20 € de comida y 30,60 € de logística para proponer 625,80 € sin IVA por el servicio."
    },
    {
      "src": "/images/productos-digitales/plan-chef-privado-showcooking-eventos/muestras/03-00fe877a5a.webp",
      "title": "Equipo de cocina",
      "alt": "Tres escenarios de inversión inicial para un chef a domicilio, desde el equipo mínimo hasta la opción de mayor coste.",
      "highlight": "¿Qué necesitas llevar contigo?",
      "caption": "Compara tres presupuestos para cuchillería, inducción portátil, cocción al vacío y vajilla."
    }
  ],
  "plan-negocio-bar-restaurante": [
    {
      "src": "/images/productos-digitales/plan-negocio-bar-restaurante/muestras/01-5d64d551b6.webp",
      "title": "Turnos de sala",
      "alt": "Extracto del plan de bar-restaurante con datos del INE y una comparación entre el menú del día y la carta de noche.",
      "highlight": "¿Mediodía o noche?",
      "caption": "Compara la ocupación de tres locales entre semana y el sábado antes de decidir cuánto pagar de alquiler."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-bar-restaurante/muestras/02-30fcc4e487.webp",
      "title": "Escenarios de venta",
      "alt": "Excel del bar con tres escenarios de ventas, costes y beneficio antes de impuestos.",
      "highlight": "De 58 a 95 cubiertos al día.",
      "caption": "Mira cómo cambian los ingresos y el resultado antes de impuestos al variar el precio medio y los días de apertura."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-bar-restaurante/muestras/03-ee70318e1b.webp",
      "title": "Local y reforma",
      "alt": "Desglose en Excel de la reforma y el acondicionamiento del bar, con 25.000 € para la obra civil.",
      "highlight": "¿Qué entra en los 53.650 €?",
      "caption": "El ejemplo desglosa obra, fianza, decoración e imprevistos para que puedas comparar cada partida con tu presupuesto."
    }
  ],
  "plan-negocio-cafeteria": [
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria/muestras/01-fd1e9c5c38.webp",
      "title": "Hora punta",
      "alt": "Extracto del plan de cafetería sobre los picos de demanda en sala y para llevar.",
      "highlight": "¿Cuándo hace falta una mano más?",
      "caption": "Cuenta las ventas por media hora y compara las bebidas que puede preparar el equipo con los pedidos que entran."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria/muestras/02-3d98298b21.webp",
      "title": "Escenarios de cafetería",
      "alt": "Tres previsiones de ingresos y costes para una cafetería con entre 80 y 115 clientes diarios.",
      "highlight": "100 clientes a 9,80 € sin IVA.",
      "caption": "Compara la previsión central con dos alternativas y comprueba el peso de la comida y la bebida en los costes."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria/muestras/03-58cf38acf5.webp",
      "title": "Equipo de cafetería",
      "alt": "Detalle en Excel del equipamiento de cafetería, con vitrina de 2.500 € y horno de 4.500 €.",
      "highlight": "De la vitrina al mostrador.",
      "caption": "Revisa cuánto supone cada compra antes de pedir ofertas de frío, horno, molinillo y mobiliario."
    }
  ],
  "plan-negocio-cafeteria-movil-eventos": [
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria-movil-eventos/muestras/01-21f5c9f5ac.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 135 invitados por evento",
      "highlight": "135 invitados por evento",
      "caption": "El escenario de partida combina 130 eventos al año con un importe medio de 6,20 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria-movil-eventos/muestras/02-a20fde2f8b.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 15.200 € para la primera partida",
      "highlight": "15.200 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de furgoneta usada con rotulación y anclajes antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cafeteria-movil-eventos/muestras/03-bb44bcc0f9.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 108.810 € de ventas en el primer año",
      "highlight": "108.810 € de ventas en el primer año",
      "caption": "Precio medio por invitado de 6,20 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-cocteleria-eventos": [
    {
      "src": "/images/productos-digitales/plan-negocio-cocteleria-eventos/muestras/01-5291c0d29b.webp",
      "title": "Calendario de eventos",
      "alt": "Extracto del plan de coctelería con referencias del sector y criterios para organizar el calendario de fincas.",
      "highlight": "¿Cuántas barras puedes atender?",
      "caption": "Cruza las fechas disponibles de cada finca con el equipo y el transporte que puedes movilizar."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cocteleria-eventos/muestras/02-095af661cf.webp",
      "title": "Precio de la barra",
      "alt": "Desglose de costes de coctelería y tres precios de ejemplo, con una propuesta intermedia de 5.165 €.",
      "highlight": "Un evento con 2.500 € de costes.",
      "caption": "La calculadora reúne los costes y compara tres precios para el mismo servicio."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-cocteleria-eventos/muestras/03-1c29eedf01.webp",
      "title": "Equipo y transporte",
      "alt": "Presupuesto de barra móvil, máquina de hielo, cristalería, iluminación y furgoneta para eventos.",
      "highlight": "¿Ya tienes furgoneta?",
      "caption": "Contrasta el coste del vehículo con el de la barra móvil, el hielo, la cristalería y las primeras compras de bebida."
    }
  ],
  "plan-negocio-finca-eventos-bodas": [
    {
      "src": "/images/productos-digitales/plan-negocio-finca-eventos-bodas/muestras/01-728b168c8c.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 82 invitados por evento",
      "highlight": "82 invitados por evento",
      "caption": "El escenario de partida combina 120 eventos al año con un importe medio de 37 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-finca-eventos-bodas/muestras/02-65a71a68c8.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 7.000 € para la primera partida",
      "highlight": "7.000 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico y dirección de obra antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-finca-eventos-bodas/muestras/03-03182e59e6.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 364.080 € de ventas en el primer año",
      "highlight": "364.080 € de ventas en el primer año",
      "caption": "Precio medio por invitado de 37 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-food-truck": [
    {
      "src": "/images/productos-digitales/plan-negocio-food-truck/muestras/01-a682e93f03.webp",
      "title": "Venta en festivales",
      "alt": "Extracto del plan de food truck sobre afluencia y pedidos por hora en un festival.",
      "highlight": "¿Cuántos pedidos puedes servir?",
      "caption": "Contrasta el público previsto con los puestos que habrá, las horas de venta y tu capacidad de despacho."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-food-truck/muestras/02-609e0ccb0d.webp",
      "title": "Ventas sobre ruedas",
      "alt": "Escenarios del food truck con 30, 45 y 65 clientes diarios y un gasto medio de 10, 12 y 14 €.",
      "highlight": "De 30 a 65 clientes al día.",
      "caption": "Mira cómo cambia la previsión de ventas con tres importes por pedido y 250 jornadas de actividad."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-food-truck/muestras/03-aaf4e02003.webp",
      "title": "Adaptación del vehículo",
      "alt": "Desglose del vehículo, la cocina móvil, el generador y las instalaciones de gas y agua.",
      "highlight": "Antes de ponerlo en marcha.",
      "caption": "A los 25.000 € del vehículo, el ejemplo añade 8.000 € de adaptación y rotulación y 10.000 € de cocina."
    }
  ],
  "plan-negocio-hamburgueseria": [
    {
      "src": "/images/productos-digitales/plan-negocio-hamburgueseria/muestras/01-50a18e4bb2.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 95 comensales al día",
      "highlight": "95 comensales al día",
      "caption": "El escenario de partida combina 300 días de apertura al año con un importe medio de 16 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-hamburgueseria/muestras/02-6fc7f3d8c8.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 3.500 € para la primera partida",
      "highlight": "3.500 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico de actividad y de extracción antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-hamburgueseria/muestras/03-71824049cd.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 456.000 € de ventas en el primer año",
      "highlight": "456.000 € de ventas en el primer año",
      "caption": "Ticket medio de 16 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-heladeria": [
    {
      "src": "/images/productos-digitales/plan-negocio-heladeria/muestras/01-c8f22d1199.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 143 clientes al día",
      "highlight": "143 clientes al día",
      "caption": "El escenario de partida combina 310 días de apertura al año con un importe medio de 4,90 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-heladeria/muestras/02-c762df0da2.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 2.500 € para la primera partida",
      "highlight": "2.500 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico y dirección de obra antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-heladeria/muestras/03-b00344b78e.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 217.217 € de ventas en el primer año",
      "highlight": "217.217 € de ventas en el primer año",
      "caption": "Ticket medio de 4,90 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-paellero-eventos": [
    {
      "src": "/images/productos-digitales/plan-negocio-paellero-eventos/muestras/01-5fef0253b2.webp",
      "title": "Tamaño del evento",
      "alt": "Extracto del plan de arroces para eventos con criterios para fijar una reserva mínima.",
      "highlight": "¿Cuántas raciones hacen falta?",
      "caption": "Ajusta el tamaño de las paelleras, el transporte y los ayudantes a la distancia y las reservas de cada fecha."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-paellero-eventos/muestras/02-13455a1570.webp",
      "title": "Escenarios de venta",
      "alt": "Excel de paellas para eventos con tres escenarios de asistencia, precios y costes variables.",
      "highlight": "De 85 a 100 invitados.",
      "caption": "Compara tres precios por persona y revisa cómo cambian los ingresos y los costes de cada temporada."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-paellero-eventos/muestras/03-9c3d480425.webp",
      "title": "Coste por ración",
      "alt": "Calculadora de paella valenciana con 120 invitados, diámetro de paellera y coste de ingredientes y gas.",
      "highlight": "Una paella para 120 invitados.",
      "caption": "El ejemplo parte de 6,70 € de materia prima por persona y añade el menaje y el gas por servicio."
    }
  ],
  "plan-negocio-panaderia": [
    {
      "src": "/images/productos-digitales/plan-negocio-panaderia/muestras/01-f47266434c.webp",
      "title": "Producción diaria",
      "alt": "Extracto del plan de panadería sobre producción por turnos y recuento de sobrantes.",
      "highlight": "¿Hace falta una segunda hornada?",
      "caption": "Separa encargos, ventas en tienda y piezas sobrantes para decidir cuánto preparar en el siguiente turno."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-panaderia/muestras/02-ded1a31caa.webp",
      "title": "Ventas de panadería",
      "alt": "Excel de panadería con tres previsiones de 120, 180 y 200 transacciones diarias.",
      "highlight": "¿Qué pasa con 180 ventas al día?",
      "caption": "El escenario central parte de 5,50 € sin IVA por compra. Compáralo con los otros dos ritmos de venta."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-panaderia/muestras/03-da2a2cb748.webp",
      "title": "Inversión en obrador",
      "alt": "Detalle de la inversión inicial de panadería con 18.000 € para el horno profesional y 4.000 € para la amasadora.",
      "highlight": "El horno, la amasadora y la divisora.",
      "caption": "Desglosa la amasadora, la divisora, la ventilación y la instalación eléctrica para comparar ofertas de equipos."
    }
  ],
  "plan-negocio-parrillero-asador-eventos": [
    {
      "src": "/images/productos-digitales/plan-negocio-parrillero-asador-eventos/muestras/01-a46b50613d.webp",
      "title": "Logística del asado",
      "alt": "Extracto del plan de asador para eventos con datos del sector y una pauta para presupuestar desplazamientos.",
      "highlight": "Antes de encender el fuego.",
      "caption": "Comprueba qué permite la finca y separa el coste del viaje, el combustible y el montaje de la parrilla."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-parrillero-asador-eventos/muestras/02-7c136b44e0.webp",
      "title": "Escenarios de venta",
      "alt": "Hoja de escenarios de parrilla con 75, 80 y 85 invitados por evento y sus costes variables.",
      "highlight": "De 75 a 85 invitados por evento.",
      "caption": "Compara la asistencia, el precio por persona y las fechas contratadas en los tres escenarios del asador."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-parrillero-asador-eventos/muestras/03-da2bacafca.webp",
      "title": "Presupuesto de parrilla",
      "alt": "Calculadora de un asado con cortes en mesa, bebidas y nueve horas de trabajo por persona.",
      "highlight": "Asado argentino para 100 personas.",
      "caption": "El ejemplo cuenta el menaje, las bebidas y las horas de cada trabajador desde la carga hasta la recogida."
    }
  ],
  "plan-negocio-pizzeria": [
    {
      "src": "/images/productos-digitales/plan-negocio-pizzeria/muestras/01-6b00c18cf0.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 66 comensales al día",
      "highlight": "66 comensales al día",
      "caption": "El escenario de partida combina 300 días de apertura al año con un importe medio de 19,50 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-pizzeria/muestras/02-b8b7598a2d.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 4.000 € para la primera partida",
      "highlight": "4.000 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico de actividad y de salida de humos antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-pizzeria/muestras/03-0556ebacba.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 386.100 € de ventas en el primer año",
      "highlight": "386.100 € de ventas en el primer año",
      "caption": "Ticket medio de 19,50 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-polleria": [
    {
      "src": "/images/productos-digitales/plan-negocio-polleria/muestras/01-0a62f50dc9.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 77 pedidos al día",
      "highlight": "77 pedidos al día",
      "caption": "El escenario de partida combina 300 días de apertura al año con un importe medio de 15,80 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-polleria/muestras/02-631acddd95.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 3.500 € para la primera partida",
      "highlight": "3.500 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico de actividad y de salida de humos antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-polleria/muestras/03-333cbbce6c.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 364.980 € de ventas en el primer año",
      "highlight": "364.980 € de ventas en el primer año",
      "caption": "Ticket medio de 15,80 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-sushi-bar": [
    {
      "src": "/images/productos-digitales/plan-negocio-sushi-bar/muestras/01-1e40c00061.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 79 comensales al día",
      "highlight": "79 comensales al día",
      "caption": "El escenario de partida combina 300 días de apertura al año con un importe medio de 20 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-sushi-bar/muestras/02-a5d184511c.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 3.500 € para la primera partida",
      "highlight": "3.500 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico de actividad y de extracción antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-sushi-bar/muestras/03-c7705a1090.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 474.000 € de ventas en el primer año",
      "highlight": "474.000 € de ventas en el primer año",
      "caption": "Ticket medio de 20 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "plan-negocio-tapas-bar": [
    {
      "src": "/images/productos-digitales/plan-negocio-tapas-bar/muestras/01-50c7955abc.webp",
      "title": "Ocupación de terraza",
      "alt": "Extracto del plan de tapas sobre el uso de la terraza y las ventas en días de lluvia.",
      "highlight": "¿Y si llueve el sábado?",
      "caption": "Compara las mesas de dentro y de fuera por turno y separa la venta de bebidas de las raciones compartidas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-tapas-bar/muestras/02-a467bea57f.webp",
      "title": "Ventas del bar",
      "alt": "Escenarios de venta de tapas con precios medios de 16, 18 y 20 € sin IVA.",
      "highlight": "De 42 a 70 cubiertos al día.",
      "caption": "Con 300 días de apertura en los tres casos, puedes comparar el efecto de la ocupación y el gasto medio."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-tapas-bar/muestras/03-54733bbdc0.webp",
      "title": "Inversión en barra",
      "alt": "Partidas de obra, extracción, cocina, refrigeración y mostrador del bar de tapas.",
      "highlight": "La barra y la cocina por separado.",
      "caption": "El ejemplo reserva 8.000 € para el mostrador y 12.000 € para la cocina, además del frío y las instalaciones."
    }
  ],
  "plan-negocio-taqueria": [
    {
      "src": "/images/productos-digitales/plan-negocio-taqueria/muestras/01-b3bc08ec51.webp",
      "title": "Actividad prevista",
      "alt": "Actividad prevista. 77 comensales al día",
      "highlight": "77 comensales al día",
      "caption": "El escenario de partida combina 300 días de apertura al año con un importe medio de 15,50 € sin IVA."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-taqueria/muestras/02-09a7a92a9c.webp",
      "title": "Inversión inicial",
      "alt": "Inversión inicial. 3.500 € para la primera partida",
      "highlight": "3.500 € para la primera partida",
      "caption": "La hoja desglosa los gastos de arranque. Aquí puedes revisar el presupuesto de proyecto técnico de actividad y de salida de humos antes de pedir ofertas."
    },
    {
      "src": "/images/productos-digitales/plan-negocio-taqueria/muestras/03-e3bab05f5f.webp",
      "title": "Resultados a tres años",
      "alt": "Resultados a tres años. 358.050 € de ventas en el primer año",
      "highlight": "358.050 € de ventas en el primer año",
      "caption": "Ticket medio de 15,50 € sin IVA en el caso práctico. Compara los ingresos de los tres ejercicios y prueba tu propia previsión."
    }
  ],
  "pro-prompts-ebook": [
    {
      "src": "/images/productos-digitales/pro-prompts-ebook/muestras/01-f319d3b9e0.webp",
      "title": "Cocina creativa",
      "alt": "Cocina creativa. De la idea al plato",
      "highlight": "De la idea al plato",
      "caption": "Prueba el ejemplo con un ingrediente de temporada y ajusta la propuesta al equipo que tienes en cocina."
    },
    {
      "src": "/images/productos-digitales/pro-prompts-ebook/muestras/02-722c0ad440.webp",
      "title": "Gestión y costes",
      "alt": "Gestión y costes. ¿Qué se queda en el plato?",
      "highlight": "¿Qué se queda en el plato?",
      "caption": "El bloque de gestión te ayuda a plantear preguntas sobre el coste de las recetas y las mermas de la partida."
    },
    {
      "src": "/images/productos-digitales/pro-prompts-ebook/muestras/03-bdcade1c39.webp",
      "title": "Catering y eventos",
      "alt": "Catering y eventos. Un servicio fuera del restaurante",
      "highlight": "Un servicio fuera del restaurante",
      "caption": "Indica cuántos invitados asistirán, qué material puedes llevar y qué restricciones tiene el espacio."
    }
  ],
  "restaurant-business-plan": [
    {
      "src": "/images/productos-digitales/restaurant-business-plan/muestras/01-52493e19ce.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 125 covers per day",
      "highlight": "125 covers per day",
      "caption": "The worked example uses 310 operating days per year and an average of $28 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/restaurant-business-plan/muestras/02-728266e525.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $3,000 in the opening budget",
      "highlight": "$3,000 in the opening budget",
      "caption": "Broker and lease review. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/restaurant-business-plan/muestras/03-e9159f9b1f.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $1,085,000 in first-year sales",
      "highlight": "$1,085,000 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "restaurant-checklist-templates": [
    {
      "src": "/images/productos-digitales/restaurant-checklist-templates/muestras/01-56b2549395.webp",
      "title": "Hot line",
      "alt": "Hot line checklist with prep times, assignments and four signed tasks.",
      "highlight": "Before the first ticket",
      "caption": "See when the line cook starts the equipment, prepares sauces and gets the hot sides ready."
    },
    {
      "src": "/images/productos-digitales/restaurant-checklist-templates/muestras/02-ab92fd51f4.webp",
      "title": "Dining room opening",
      "alt": "Front-of-house checklist showing completed table settings and menu placement.",
      "highlight": "The first tables of the day",
      "caption": "Assign the dining room check, table settings and menus before guests arrive."
    },
    {
      "src": "/images/productos-digitales/restaurant-checklist-templates/muestras/03-0b09fbd18f.webp",
      "title": "Patio season",
      "alt": "Patio opening tasks with lead times and staff initials.",
      "highlight": "A month before opening",
      "caption": "Work back from opening day to check the permit, outdoor furniture and shade equipment."
    }
  ],
  "restaurant-financial-plan-templates": [
    {
      "src": "/images/productos-digitales/restaurant-financial-plan-templates/muestras/01-e8a1f50b34.webp",
      "title": "Budget versus actual",
      "alt": "Budget versus actual. Sales beat the plan by 2,250",
      "highlight": "Sales beat the plan by 2,250",
      "caption": "January’s dining room sales exceed the budget. The channel breakdown also shows where sales fell short."
    },
    {
      "src": "/images/productos-digitales/restaurant-financial-plan-templates/muestras/02-bfe6ee87b2.webp",
      "title": "Build-out budget",
      "alt": "Build-out budget. Masonry runs over budget",
      "highlight": "Masonry runs over budget",
      "caption": "The actual cost rose from 13,400 to 14,500. Check the variance on each line before adjusting the remaining budget."
    },
    {
      "src": "/images/productos-digitales/restaurant-financial-plan-templates/muestras/03-7a1a464714.webp",
      "title": "Break-even inputs",
      "alt": "Break-even inputs. 3,000 a month in rent",
      "highlight": "3,000 a month in rent",
      "caption": "Review rent, labor and utilities together before estimating the sales needed to cover fixed costs."
    }
  ],
  "restaurant-inventory-templates": [
    {
      "src": "/images/productos-digitales/restaurant-inventory-templates/muestras/01-bfd30e5d2a.webp",
      "title": "Kitchen inventory",
      "alt": "Kitchen inventory. 9 lb of chicken left",
      "highlight": "9 lb of chicken left",
      "caption": "The count falls below the 18 lb minimum. The order column suggests 31 lb to bring stock back to 40."
    },
    {
      "src": "/images/productos-digitales/restaurant-inventory-templates/muestras/02-ce29c238dd.webp",
      "title": "Daily waste log",
      "alt": "Daily waste log. 5 lb of cod discarded",
      "highlight": "5 lb of cod discarded",
      "caption": "Trace a cold chain failure from the quantity lost to its cost and the action assigned to the sous chef."
    },
    {
      "src": "/images/productos-digitales/restaurant-inventory-templates/muestras/03-953160a1fa.webp",
      "title": "Bar inventory",
      "alt": "Bar inventory. 24 lb of coffee to order",
      "highlight": "24 lb of coffee to order",
      "caption": "With 6 lb on hand and a target of 30, the sheet flags the item for the next order."
    }
  ],
  "restaurant-schedule-templates": [
    {
      "src": "/images/productos-digitales/restaurant-schedule-templates/muestras/01-fdd9b4fbe6.webp",
      "title": "Time log",
      "alt": "Time log. Nine hours on Sam’s first shift",
      "highlight": "Nine hours on Sam’s first shift",
      "caption": "Clock-in, clock-out and a half-hour break sit alongside the scheduled hours for the same day."
    },
    {
      "src": "/images/productos-digitales/restaurant-schedule-templates/muestras/02-2a75ec7aab.webp",
      "title": "Shift codes",
      "alt": "Shift codes. An eight-hour morning shift",
      "highlight": "An eight-hour morning shift",
      "caption": "Check the start and end times for each shift before you fill out the weekly rota."
    },
    {
      "src": "/images/productos-digitales/restaurant-schedule-templates/muestras/03-83b4d5a7a3.webp",
      "title": "New hire checklist",
      "alt": "New hire checklist. Sam joins the kitchen in February",
      "highlight": "Sam joins the kitchen in February",
      "caption": "Assign each hiring task to an owner and mark paperwork as complete before the first shift."
    }
  ],
  "rotisserie-chicken-restaurant-business-plan": [
    {
      "src": "/images/productos-digitales/rotisserie-chicken-restaurant-business-plan/muestras/01-121786eeea.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 130 covers per day",
      "highlight": "130 covers per day",
      "caption": "The worked example uses 360 operating days per year and an average of $17.50 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/rotisserie-chicken-restaurant-business-plan/muestras/02-0e82a110e7.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $13,000 in the opening budget",
      "highlight": "$13,000 in the opening budget",
      "caption": "Architect, MEP & hood drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/rotisserie-chicken-restaurant-business-plan/muestras/03-7940f56fa4.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $819,000 in first-year sales",
      "highlight": "$819,000 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "seafood-restaurant-checklist-templates": [
    {
      "src": "/images/productos-digitales/seafood-restaurant-checklist-templates/muestras/01-eaaaa5b990.webp",
      "title": "Live tank checks",
      "alt": "Lobster tank log with four sample readings and a filter check.",
      "highlight": "Four readings from one tank",
      "caption": "Record water temperature, dissolved oxygen, salinity and pH together for the lobster tank."
    },
    {
      "src": "/images/productos-digitales/seafood-restaurant-checklist-templates/muestras/02-a69b54cf26.webp",
      "title": "Raw bar display",
      "alt": "Seafood counter setup with trays, quantities and assignments.",
      "highlight": "A tray for each group",
      "caption": "Prepare the ice bed and organize shellfish, bivalves and squid on the display."
    },
    {
      "src": "/images/productos-digitales/seafood-restaurant-checklist-templates/muestras/03-9ae89fcc9c.webp",
      "title": "Opening the restaurant",
      "alt": "Seafood restaurant opening with tank checks and a loss log.",
      "highlight": "From tank to display",
      "caption": "Check aeration, filters and live shellfish before setting up the ice display."
    }
  ],
  "sushi-restaurant-business-plan": [
    {
      "src": "/images/productos-digitales/sushi-restaurant-business-plan/muestras/01-9f186dd2b5.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 115 covers per day",
      "highlight": "115 covers per day",
      "caption": "The worked example uses 310 operating days per year and an average of $32.50 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/sushi-restaurant-business-plan/muestras/02-95769b958b.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $14,000 in the opening budget",
      "highlight": "$14,000 in the opening budget",
      "caption": "Architect, MEP & hood drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/sushi-restaurant-business-plan/muestras/03-de780dc8b9.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $1,158,625 in first-year sales",
      "highlight": "$1,158,625 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "taco-shop-business-plan": [
    {
      "src": "/images/productos-digitales/taco-shop-business-plan/muestras/01-4fb045efd5.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 115 covers per day",
      "highlight": "115 covers per day",
      "caption": "The worked example uses 308 operating days per year and an average of $17.50 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/taco-shop-business-plan/muestras/02-abaaa7bc9c.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $12,000 in the opening budget",
      "highlight": "$12,000 in the opening budget",
      "caption": "Architect, MEP & hood drawings, plan review & permit fees. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/taco-shop-business-plan/muestras/03-e7cada6ce2.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $619,850 in first-year sales",
      "highlight": "$619,850 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ],
  "taco-shop-checklist-templates": [
    {
      "src": "/images/productos-digitales/taco-shop-checklist-templates/muestras/01-b099bc7809.webp",
      "title": "Trompo prep",
      "alt": "Marinade checklist with batch tracking and prep times for al pastor.",
      "highlight": "The night before service",
      "caption": "Assign the meat and adobo weighing, batch records and container check to the taco team."
    },
    {
      "src": "/images/productos-digitales/taco-shop-checklist-templates/muestras/02-aa70f24b52.webp",
      "title": "Tortillas and comal",
      "alt": "Tortilla machine calibration and comal prep with staff initials.",
      "highlight": "The first tortilla of the day",
      "caption": "Check the machine settings and tortilla thickness before weighing a sample."
    },
    {
      "src": "/images/productos-digitales/taco-shop-checklist-templates/muestras/03-0836267247.webp",
      "title": "Counter and register",
      "alt": "Taco counter checklist with allergy questions and order confirmation.",
      "highlight": "From the register to the kitchen",
      "caption": "Follow how the counter team checks for allergies and passes the information to the kitchen."
    }
  ],
  "wedding-venue-business-plan": [
    {
      "src": "/images/productos-digitales/wedding-venue-business-plan/muestras/01-522976f97e.webp",
      "title": "Operating assumptions",
      "alt": "Operating assumptions. 90 guests per event",
      "highlight": "90 guests per event",
      "caption": "The worked example uses 100 events per year and an average of $68 before sales tax. Change these inputs to test your own forecast."
    },
    {
      "src": "/images/productos-digitales/wedding-venue-business-plan/muestras/02-a0356c4a30.webp",
      "title": "Startup costs",
      "alt": "Startup costs. $25,000 in the opening budget",
      "highlight": "$25,000 in the opening budget",
      "caption": "Architect, engineer & code consultant. Compare this line in the US example with the quotes you receive for your project."
    },
    {
      "src": "/images/productos-digitales/wedding-venue-business-plan/muestras/03-8613c03c56.webp",
      "title": "Three-year profit and loss",
      "alt": "Three-year profit and loss. $612,000 in first-year sales",
      "highlight": "$612,000 in first-year sales",
      "caption": "See how the sample sales forecast changes over three years. Try a different volume or price to measure the impact on revenue."
    }
  ]
};

export function productPreviews(slug: string): readonly Preview[] {
  return Object.hasOwn(previews, slug) ? previews[slug] : [];
}

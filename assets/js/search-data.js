// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-accueil",
    title: "Accueil",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-à-propos-du-circee",
          title: "À Propos du CIRCEE",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about/";
          },
        },{id: "nav-calendrier",
          title: "Calendrier",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/calendar/";
          },
        },{id: "post-séance-état-environnemental",
        
          title: "Séance État environnemental",
        
        description: "La séance « État environnemental » du séminaire des doctorant·e·s du CIRCEE se tient le jeudi 17 décembre, de 13h30 à 17h30, à SciencesPo Paris, Campus Saint-Thomas salle B01 et en hybride !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-Etat/";
          
        },
      },{id: "post-séance-besoins",
        
          title: "Séance Besoins",
        
        description: "La huitième séance de la session 2026 se tiendra le vendredi 4 décembre au CIRED, en salle de conférence et en hybride !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-besoins/";
          
        },
      },{id: "post-séance-limites-planétaires",
        
          title: "Séance Limites planétaires",
        
        description: "La sixième séance de la session 2026 se tiendra le jeudi 22 octobre au CIRED, en salle de conférence et en hybride !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-LP/";
          
        },
      },{id: "post-séance-théorie-de-la-régulation-et-écologie",
        
          title: "Séance Théorie de la Régulation et Écologie",
        
        description: "La cinquième séance de la session 2026 se tiendra le vendredi 25 septembre à la MSH Paris Nord, dans l&#39;Auditorium et en hybride !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-regulation/";
          
        },
      },{id: "post-séance-métaux-critique-et-sud-s",
        
          title: "Séance métaux critique et Sud(s)",
        
        description: "La quatrième séance de la session 2026 se tiendra le jeudi 4 juin à la MSH Paris Nord !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-Sud-metaux/";
          
        },
      },{id: "post-séance-histoire-et-conjoncture-de-l-39-agriculture-française",
        
          title: "Séance histoire et conjoncture de l&#39;agriculture française",
        
        description: "La troisième séance de la session 2026 se tiendra le 29 mai à l&#39;UFR TEB, à Jussieu !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-agri/";
          
        },
      },{id: "post-séance-de-modélisation-amp-macroéconomie-écologique",
        
          title: "Séance de modélisation &amp; macroéconomie écologique",
        
        description: "La deuxième séance de la session 2026 se tiendra le 7 mai à la MSH Paris Nord !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-de-modelo/";
          
        },
      },{id: "post-séance-de-lancement",
        
          title: "Séance de lancement",
        
        description: "La première séance de la session 2026 se tiendra le 12 mars au Muséum National d&#39;Histoire Naturelle !",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seance-de-lancement/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

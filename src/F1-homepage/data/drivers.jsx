// 팀·드라이버 데이터 (기존 HTML의 data-* 속성을 배열로 옮김)
export const asset = (path) => `${process.env.PUBLIC_URL}/${path}`;

export const teams = [
  {
    "id": "mercedes",
    "name": "Mercedes",
    "className": "mercedes",
    "url": "https://www.mercedesamgf1.com/",
    "main": true,
    "drivers": [
      {
        "name": "George Russell",
        "number": "#63",
        "country": "United Kingdom",
        "title": "0",
        "description": "꾸준한 성적과 안정적인 레이스 운영 능력을 보여주는 메르세데스의 에이스입니다.",
        "image": "images/Russell.png"
      },
      {
        "name": "Kimi Antonelli",
        "number": "#12",
        "country": "Italy",
        "title": "0",
        "description": "메르세데스가 큰 기대를 걸고 발탁한 놀라운 재능의 차세대 이탈리안 루키입니다.",
        "image": "images/Antonelli.png"
      }
    ]
  },
  {
    "id": "ferrari",
    "name": "Ferrari",
    "className": "ferrari",
    "url": "https://www.ferrari.com/en-EN/formula1",
    "main": true,
    "drivers": [
      {
        "name": "Charles Leclerc",
        "number": "#16",
        "country": "Monaco",
        "title": "0",
        "description": "페라리의 프랜차이즈 스타로, 타의 추종을 불허하는 압도적인 예선 주행 능력을 자랑합니다.",
        "image": "images/Leclerc.png"
      },
      {
        "name": "Lewis Hamilton",
        "number": "#44",
        "country": "United Kingdom",
        "title": "7",
        "description": "F1 역사상 가장 성공한 7회 월드 챔피언 중 한 명으로, 페라리로 이적하여 새로운 역사를 쓰고 있는 살아있는 전설입니다.",
        "image": "images/Hamillton.png"
      }
    ]
  },
  {
    "id": "redbull",
    "name": "Red Bull Racing",
    "className": "redbull",
    "url": "https://www.redbullracing.com/",
    "main": true,
    "drivers": [
      {
        "name": "Max Verstappen",
        "number": "#3",
        "country": "Netherlands",
        "title": "4",
        "description": "4연속 월드 챔피언(2021~2024)을 달성하며 압도적인 스피드와 강력한 드라이빙으로 F1 무대를 호령하는 선수입니다.",
        "image": "images/Verstappen.png"
      },
      {
        "name": "Isack Hadjar",
        "number": "#6",
        "country": "France",
        "title": "0",
        "description": "레드불 유스 시스템을 거쳐 강력한 잠재력과 스피드를 인정받은 젊은 드라이버입니다.",
        "image": "images/Hadjar.png"
      }
    ]
  },
  {
    "id": "mclaren",
    "name": "McLaren",
    "className": "mclaren",
    "url": "https://www.mclaren.com/racing/formula-1/",
    "main": true,
    "drivers": [
      {
        "name": "Lando Norris",
        "number": "#1",
        "country": "United Kingdom",
        "title": "1",
        "description": "2025년 생애 첫 월드 챔피언에 등극하며 맥라렌의 부활을 완벽하게 이끌어낸 영국 출신의 최고 에이스입니다.",
        "image": "images/Norris.png"
      },
      {
        "name": "Oscar Piastri",
        "number": "#81",
        "country": "Australia",
        "title": "0",
        "description": "베테랑과 같은 침착함과 놀라운 레이스 크래프트를 보여주며 팀의 더블 타이틀을 이끄는 뛰어난 선수입니다.",
        "image": "images/Piastri.png"
      }
    ]
  },
  {
    "id": "alpine",
    "name": "Alpine",
    "className": "alpine",
    "url": "https://www.alpinecars.com/formula-1/",
    "main": false,
    "drivers": [
      {
        "name": "Pierre Gasly",
        "number": "#10",
        "country": "France",
        "title": "0",
        "description": "알핀의 주축 드라이버로 언제나 끈질기고 안정적인 레이스 운영이 돋보입니다.",
        "image": "images/Gasly.png"
      },
      {
        "name": "Franco Colapinto",
        "number": "#43",
        "country": "Argentina",
        "title": "0",
        "description": "뛰어난 적응력과 패기 넘치는 스피드로 단숨에 두각을 나타낸 아르헨티나의 유망주입니다.",
        "image": "images/Colapinto.png"
      }
    ]
  },
  {
    "id": "haas",
    "name": "Haas F1 Team",
    "className": "haas",
    "url": "https://www.haasf1team.com/",
    "main": false,
    "drivers": [
      {
        "name": "Esteban Ocon",
        "number": "#31",
        "country": "France",
        "title": "0",
        "description": "치열한 휠투휠 배틀에 강하며, 팀을 위해 꾸준하게 포인트를 가져오는 선수입니다.",
        "image": "images/Ocon.png"
      },
      {
        "name": "Oliver Bearman",
        "number": "#87",
        "country": "United Kingdom",
        "title": "0",
        "description": "하위 카테고리부터 뛰어난 재능으로 많은 주목을 받아온 실력파 젊은 드라이버입니다.",
        "image": "images/Bearman.png"
      }
    ]
  },
  {
    "id": "racingbulls",
    "name": "Racing Bulls",
    "className": "racingbulls",
    "url": "https://www.visacashapprb.com/",
    "main": false,
    "drivers": [
      {
        "name": "Liam Lawson",
        "number": "#30",
        "country": "New Zealand",
        "title": "0",
        "description": "대체 투입될 때마다 놀라운 적응력과 확실한 퍼포먼스를 보여준 실력파 드라이버입니다.",
        "image": "images/Lawson.png"
      },
      {
        "name": "Arvid Lindblad",
        "number": "#41",
        "country": "United Kingdom",
        "title": "0",
        "description": "레드불 유스 시스템이 키워낸 또 단 차세대 특급 유망주입니다.",
        "image": "images/Lindblad.png"
      }
    ]
  },
  {
    "id": "williams",
    "name": "Williams",
    "className": "williams",
    "url": "https://www.williamsf1.com/",
    "main": false,
    "drivers": [
      {
        "name": "Alexander Albon",
        "number": "#23",
        "country": "Thailand",
        "title": "0",
        "description": "윌리엄스의 부활을 든든하게 이끌고 있는 믿음직한 에이스 드라이버입니다.",
        "image": "images/Albon.png"
      },
      {
        "name": "Carlos Sainz",
        "number": "#55",
        "country": "Spain",
        "title": "0",
        "description": "아주 지능적인 레이스 운영 능력과 탄탄한 기본기를 두루 갖춘 베테랑입니다.",
        "image": "images/Sainz.png"
      }
    ]
  },
  {
    "id": "audi",
    "name": "Audi",
    "className": "audi",
    "url": "https://www.audi.com/en/sport/formula-1.html",
    "main": false,
    "drivers": [
      {
        "name": "Nico Hulkenberg",
        "number": "#27",
        "country": "Germany",
        "title": "0",
        "description": "풍부한 경험과 엄청난 퀄리파잉(예선) 퍼포먼스를 뽐내는 실력파 드라이버입니다.",
        "image": "images/Hulkenberg.png"
      },
      {
        "name": "Gabriel Bortoleto",
        "number": "#5",
        "country": "Brazil",
        "title": "0",
        "description": "하위 카테고리를 완벽히 평정하고 F1 무대에 올라온 브라질의 최고 기대주입니다.",
        "image": "images/Bortoleto.png"
      }
    ]
  },
  {
    "id": "aston",
    "name": "Aston Martin",
    "className": "aston",
    "url": "https://www.astonmartinf1.com/",
    "main": false,
    "drivers": [
      {
        "name": "Fernando Alonso",
        "number": "#14",
        "country": "Spain",
        "title": "2",
        "description": "2회 월드 챔피언 출신으로, 불굴의 투지와 마법 같은 레이스 크래프트를 보여주는 F1의 살아있는 전설입니다.",
        "image": "images/Alonso.png"
      },
      {
        "name": "Lance Stroll",
        "number": "#18",
        "country": "Canada",
        "title": "0",
        "description": "날카로운 스타트 능력과 특히 비 오는 날(웻 컨디션)에 강점을 보이는 선수입니다.",
        "image": "images/Stroll.png"
      }
    ]
  },
  {
    "id": "cadillac",
    "name": "Cadillac",
    "className": "cadillac",
    "url": "https://www.cadillac.com/formula-1",
    "main": false,
    "drivers": [
      {
        "name": "Sergio Perez",
        "number": "#11",
        "country": "Mexico",
        "title": "0",
        "description": "신들린 타이어 관리 능력을 가져 '타이어 깎는 장인'이라 불리는 노련한 베테랑입니다.",
        "image": "images/Perez.png"
      },
      {
        "name": "Valtteri Bottas",
        "number": "#77",
        "country": "Finland",
        "title": "0",
        "description": "수년간 월드 챔피언 팀에서 검증받은 빠른 속도와 팀플레이 능력을 지닌 선수입니다.",
        "image": "images/Bottas.png"
      }
    ]
  }
];

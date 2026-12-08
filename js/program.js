// Загружаем данные о программе и её участниках.
fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    // Название программы — в заголовок вкладки браузера и в заголовок страницы.
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    
    // textContent вставляет именно текст, а не HTML — это безопасно.
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    
    // Добавляем ссылку и делаем для неё текст
    const progUrl = document.querySelector("#programUrl");
    progUrl.href = program.programUrl;
    progUrl.textContent = "Перейти на сайт программы";

    // Для каждого участника строим HTML-карточку, склеиваем и вставляем в контейнер.
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col">
          <div class="d-flex flex-column m-1 p-2 border bg-body" style="width: 300px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
            
            <img src="${person.photo}" class="card-img-top people" alt="${person.alt}" style="height: 250px; object-fit: cover; border-radius: 8px;">
            
            <div class="card-body d-flex flex-column p-2">
              <p class="card-subtitle text-secondary mb-1" style="font-size: 14px;">${person.role}</p>
              <h6 class="card-title fw-bold" style="color: #004d40;">${person.name}</h6>
              <p class="card-text small flex-grow-1" style="color: #555;">${person.note}</p>
              <a href="mailto:${person.email}" class="mb-2 text-decoration-none">${person.email}</a>
              
              <!-- Проверяем: если есть ссылка на первую контрольную (kr1Url), значит это студент -->
              ${person.kr1Url ? `
              <a href="${person.kr1Url}" target="_blank" class="d-block mt-1" style="color: #4caf50; font-weight: bold;">Контрольная 1</a>
              <a href="${person.kr2Url}" target="_blank" class="d-block" style="color: #4caf50; font-weight: bold;">Контрольная 2</a>
               ` : `
              <a href="${person.siteUrl}" target="_blank" class="d-block mt-1" style="color: #4caf50; font-weight: bold;">Ссылка на страницу ВШЭ</a>`}
            </div>

          </div>
        </div>
      `)
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить данные программы:", error));
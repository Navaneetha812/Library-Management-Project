// Book data
const bookData = [
    ["Atomic Habits", "James Clear", "0735211299", "A guide to building good habits and breaking bad ones."],
    ["The Psychology of Money", "Morgan Housel", "0857197681", "Learn how people think about money, saving and wealth."],
    ["Ikigai", "Hector Garcia and Francesc Miralles", "0143130722", "Discover the Japanese concept of finding purpose in life."],
    ["Rich Dad Poor Dad", "Robert Kiyosaki", "1612680194", "Learn the difference between working for money and making money work for you."],
    ["The Alchemist", "Paulo Coelho", "0062315005", "A journey about dreams, courage and discovering your purpose."],
    ["Wings of Fire", "A.P.J. Abdul Kalam", "8173711461", "The inspiring autobiography of Dr. A.P.J. Abdul Kalam."],
    ["Think and Grow Rich", "Napoleon Hill", "1585424331", "Explore principles of achievement, ambition and success."],
    ["The Power of Your Subconscious Mind", "Joseph Murphy", "073520995X", "Understand how thoughts and beliefs influence your life."],
    ["Deep Work", "Cal Newport", "1455586692", "Learn to focus deeply and produce meaningful work."],
    ["The 5 AM Club", "Robin Sharma", "1443456624", "A story about building a productive morning routine."],
    ["How to Win Friends and Influence People", "Dale Carnegie", "0671027034", "Improve communication and relationships with others."],
    ["The 7 Habits of Highly Effective People", "Stephen R. Covey", "1982137274", "Learn habits that support personal and professional growth."],
    ["You Can Win", "Shiv Khera", "9382951717", "Practical lessons about confidence and positive thinking."],
    ["The Secret", "Rhonda Byrne", "1582701709", "Explore the idea of positive thinking and personal goals."],
    ["Can't Hurt Me", "David Goggins", "1544512287", "A memoir about discipline, resilience and mental strength."],
    ["The Monk Who Sold His Ferrari", "Robin Sharma", "0062515675", "A story about happiness, balance and personal growth."],
    ["Start With Why", "Simon Sinek", "1591846447", "Understand how purpose can inspire people and organizations."],
    ["The Intelligent Investor", "Benjamin Graham", "0060555661", "An introduction to thoughtful, long-term investing principles."],
    ["Zero to One", "Peter Thiel", "0804139296", "Explore innovation and building something new."],
    ["My Experiments with Truth", "Mahatma Gandhi", "0486245934", "Mahatma Gandhi's autobiography and reflections on his life."],
    ["Sapiens", "Yuval Noah Harari", "0062316095", "Explore the history and development of humankind."],
    ["The Power of Now", "Eckhart Tolle", "9781577314806", "Learn about awareness and living in the present moment."],
    ["Richest Man in Babylon", "George S. Clason", "0451205367", "Learn timeless lessons about saving and managing money."],
    ["Man's Search for Meaning", "Viktor E. Frankl", "0807014273", "Reflections on finding meaning even during difficult times."],
    ["The Art of Thinking Clearly", "Rolf Dobelli", "0062219693", "Recognize common thinking errors and make clearer decisions."]
];

// Convert book data into complete book objects.
const books = bookData.map((item, index) => {
    return {
        id: index + 1,
        title: item[0],
        author: item[1],
        image: item[0] === "The Power of Now"
    ? "https://images-na.ssl-images-amazon.com/images/P/1577314808.01.L.jpg"
    : `https://covers.openlibrary.org/b/isbn/${item[2]}-L.jpg`,
        description: item[3],

        // Three original reading-guide sections for each book.
        chapters: [
            {
                title: "Understanding the Main Ideas",
                summary: `Explore the central ideas behind ${item[0]}.`,
                content: `This reading section introduces the main ideas of ${item[0]}. ${item[3]} As you read, identify the important concepts, understand the author's message and think about how these ideas connect to everyday life.`
            },
            {
                title: "Important Lessons and Examples",
                summary: "Explore useful lessons and think about how they can be applied.",
                content: `In this section, reflect on the lessons presented in ${item[0]}. Consider examples from your own experiences. Think about which ideas are most useful, why they matter and how you could apply them in your studies, work or personal life.`
            },
            {
                title: "Practical Application and Reflection",
                summary: "Turn what you have learned into practical actions.",
                content: `Use this final reading guide to reflect on ${item[0]}. Write down three important things you learned. Choose one idea to practise in your daily routine, and review your progress after a few days.`
            }
        ]
    };
});

// Get HTML elements
const booksContainer = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const showAllBtn = document.getElementById("showAllBtn");
const detailsSection = document.getElementById("detailsSection");
const detailsContent = document.getElementById("detailsContent");
const sectionTitle = document.getElementById("sectionTitle");

// Keep track of the books currently displayed.
let currentBooks = books;
// Display books
function displayBooks(bookList) {
    currentBooks = bookList;
    booksContainer.innerHTML = "";
    detailsSection.hidden = true;
    sectionTitle.textContent = "Popular Books";

    if (bookList.length === 0) {
        booksContainer.innerHTML =
            "<p class='no-results'>No books found. Try another title or author.</p>";
        return;
    }

    bookList.forEach((book) => {
        const bookCard = document.createElement("div");
        bookCard.className = "book-card";
        bookCard.innerHTML = `
            <img src="${book.image}"
                alt="${book.title}"onerror="this.onerror=null; this.src='https://placehold.co/200x280?text=Book+Cover';">
            <h3>${book.title}</h3>
            <p>By ${book.author}</p>`;

        bookCard.addEventListener("click", function () {
            showBookDetails(book);
        });

        booksContainer.appendChild(bookCard);
    });
}

// Search books by title or author
function searchBooks() {
    const searchValue = searchInput.value.toLowerCase().trim();
    if (searchValue === "") {
        displayBooks(books);
        return;
    }

    const filteredBooks = books.filter((book) => {
        return book.title.toLowerCase().includes(searchValue) ||
               book.author.toLowerCase().includes(searchValue);
    });

    displayBooks(filteredBooks);
    sectionTitle.textContent = "Search Results";
}

// Display selected book details
function showBookDetails(book) {
    booksContainer.innerHTML = "";
    detailsSection.hidden = false;

    detailsContent.innerHTML = `<button class="back-btn" id="backToBooks">← Back to Books</button>
        <div class="book-info">
            <img src="${book.image}"
                alt="${book.title}"onerror="this.onerror=null; this.src='https://placehold.co/200x280?text=Book+Cover';">

            <div>
                <h2>${book.title}</h2>
                <p><strong>Author:</strong> ${book.author}</p>
                <p>${book.description}</p>
                <p><strong>Reading guides:</strong> ${book.chapters.length}</p>
            </div>

        </div>

        <h2 class="chapters-heading">Reading Guide</h2>
        <div class="chapters">
            ${book.chapters.map((chapter, index) => `<div class="chapter-card">
                    <h3>Section ${index + 1}: ${chapter.title}</h3>
                    <p>${chapter.summary}</p>
                    <button class="read-btn" data-index="${index}">Read More</button></div>`).join("")}
                    </div>`;

    document.getElementById("backToBooks").addEventListener("click", function () {
        displayBooks(currentBooks);
    });

    const readButtons = detailsContent.querySelectorAll(".read-btn");
    readButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const chapterIndex = Number(this.dataset.index);
            showChapterContent(book, chapterIndex);

        });
    });
}

// Display individual reading section
function showChapterContent(book, chapterIndex) {
    const chapter = book.chapters[chapterIndex];
    detailsContent.innerHTML = `<button class="back-btn" id="backToChapters">← Back to Reading Guide</button>
     <div class="chapter-reading">
     <h2>${book.title}</h2>
     <h3>${chapter.title}</h3>
     <p>${chapter.summary}</p>
     <p>${chapter.content}</p>
     </div>`;

    document.getElementById("backToChapters").addEventListener("click", function () {
        showBookDetails(book);
    });
}

// Search button click event
searchBtn.addEventListener("click", searchBooks);

// Search when Enter key is pressed
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchBooks();
    }
});

// Show all books button
showAllBtn.addEventListener("click", function () {
    searchInput.value = "";
    displayBooks(books);
});

// Display all books when the page first opens
displayBooks(books);
class GetAPI {
  constructor() {
    this.options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "9a4d70bf3emshe9556d9fd84dea4p17fd40jsn269873ef9659",
        "x-rapidapi-host": "shazam.p.rapidapi.com",
      },
    };
    this.baseURL = "https://shazam.p.rapidapi.com";
  }

  async getData() {
    const response = await fetch(
      `${this.baseURL}/search?term=linkinpark%20the%20rain`,
      this.options
    );
    const data = await response.json();
    return data.tracks.hits.map((item) => item.track);
  }

  async searchingCardsAPI(value) {
    const res = await fetch(
      `${this.baseURL}/search?term=${value}%20the%20rain`,
      this.options
    );
    const data = await res.json();
    return data.tracks.hits.map((item) => item.track);
  }
}

export { GetAPI };

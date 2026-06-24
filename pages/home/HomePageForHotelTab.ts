import { Page } from "@playwright/test";
import { CommonPage } from "../components/CommonPage";
import { SearchBar } from "../components/SearchBar";
import { AuthForm } from "../components/AuthForm";


export class HomePageForHotelTab extends CommonPage {
    readonly searchBar: SearchBar;
    readonly authForm: AuthForm;

    constructor(page: Page){
        super(page);
        this.searchBar = new SearchBar(page);
        this.authForm = new AuthForm(page);
    }
}
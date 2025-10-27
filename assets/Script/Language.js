class Language {
    constructor() {
        this.VN = 0;
        this.EN = 1;
        this.US = 1;
        this.JP = 2;
        this.KR = 3;
        this.TW = 4;
        this.GE = 5;
        this.ES = 6; // tay ban nha
        this.PT = 7; // bo dao nha
        this.RU = 8; // Nga
        this.HI = 9; // An Do
        this.AR = 10; // A Rap
        this.ID = 11; // In do
        this.PH = 12; // philipines
        this.TH = 13; // Thai Lan
        this.language = this.EN;
        this.taptoplay = ['Chạm để tấn công !!!', 'DRAG TO MOVE!', 'タップ＆長押しでプレイ !!!', '재생하려면 길게 누릅니다 !!!', '點 按 並 按 住 即 可 播 放 !!!', 'Tippen und halten Sie, um zu spielen'
            , 'Toque para luchar !!!', 'Toque para lutar !!!', 'Нажмите, чтобы сражаться !!!', 'लड़ने के लिए टैप करें !!!', 'اضغط للقتال', 'Ketuk untuk bertarung !!!', '', 'แตะเพื่อต่อสู้ !!!'

        ];
        this.taptocontinue = ['CHẠM ĐỂ TIẾP TỤC !!!', 'TAP TO CONTINUE !!!', '続行するにはタップしてください!!!', '계속하려면 탭하세요 !!!', '點 擊 繼 續！', 'Tippen und halten Sie, um zu spielen'
            , 'Pulse para continuar !!!', 'Clique para continuar !!!', 'Нажмите, чтобы сражаться !!!', 'लड़ने के लिए टैप करें !!!', 'اضغط للقتال', 'Ketuk untuk bertarung !!!', '', 'แตะเพื่อต่อสู้ !!!'

        ];
    }
    getTapToPlay() {
        return this.taptoplay[this.language];
    }
    getTapToContinue() {
        return this.taptocontinue[this.language];
    }

    getLanguage() {
        var lang = 'VI';
        switch (this.language) {
            case this.VI:
                lang = 'VI';
                break;
            case this.EN:
                lang = 'EN';
                break;
            case this.JP:
                lang = 'JP';
                break;
            case this.KR:
                lang = 'KR';
                break;
            case this.TW:
                lang = 'TW';
                break;
            case this.DE:
                lang = 'DE';
                break;
            case this.ES:
                lang = 'ES';
                break;
            case this.PT:
                lang = 'PT';
                break;
            case this.RU:
                lang = 'RU';
                break;
            case this.HI:
                lang = 'HI';
                break;
            case this.AR:
                lang = 'AR';
                break;
            case this.ID:
                lang = 'ID';
                break;
            case this.PH:
                lang = 'PH';
                break;
            case this.TH:
                lang = 'TH';
                break;
        }
        return lang;
    }
}
var language = new Language();
export default language;
export class Telemetry {
    static entries: Record<string, any> = {
        "conways/size": 50,
        "conways/interval": 20,
        "conways/paused": false,
    };

    static setDefault() {
        Telemetry.entries = {
            "conways/size": 50,
            "conways/interval": 20,
            "conways/paused": false,
        }
    }
}
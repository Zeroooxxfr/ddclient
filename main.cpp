#include <iostream>
#include <string>
int main(int argc, char** argv) {
    if (argc > 1 && std::string(argv[1]) == "info") {
        std::cout << R"({"ok":true,"name":"GRID Native Helper","version":"2.0.0"})";
        return 0;
    }
    std::cout << "GRID Native Helper 2.0.0\n";
    return 0;
}

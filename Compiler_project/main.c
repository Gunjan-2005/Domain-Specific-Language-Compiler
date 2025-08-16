#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "dsl_parser.tab.h"

extern FILE *yyin;
extern int yyparse();
extern FILE* py_code;

int main(int argc, char* argv[]) {
    if (argc != 2) {
        printf("Usage: %s <filename.dsl>\n", argv[0]);
        return 1;
    }

    char* input_filename = argv[1];

    char output_filename[256];
    strcpy(output_filename, input_filename);
    char* dot = strrchr(output_filename, '.');
    if (dot && strcmp(dot, ".dsl") == 0) {
        strcpy(dot, ".py");
    } else {
        strcat(output_filename, ".py");
    }

    yyin = fopen(input_filename, "r");
    if (!yyin) {
        printf("Error: Cannot open input file: %s\n", input_filename);
        return 1;
    }

    py_code = fopen(output_filename, "w");
    if (!py_code) {
        printf("Error: Cannot create output file: %s\n", output_filename);
        fclose(yyin);
        return 1;
    }

    fprintf(py_code, "import pandas as pd\n");
    fprintf(py_code, "import matplotlib.pyplot as plt\n");

    yyparse();

    fclose(yyin);
    fclose(py_code);

    char command[512];
    snprintf(command, sizeof(command),
        "/cygdrive/c/Users/Gunjan/AppData/Local/Programs/Python/Python311/python.exe %s",
        output_filename);

    system(command);

    return 0;
}

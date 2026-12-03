package route

import (
	"fmt"
	"net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "Hello ! Next.js API Route from Go .")
}
